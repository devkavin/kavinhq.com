import { spawn } from "node:child_process";
import { mkdir, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join, relative, resolve } from "node:path";

const siteBase = (process.env.KAVINHQ_SITE_BASE || "http://127.0.0.1:5173").replace(/\/$/, "");
const apiBase = (process.env.KAVINHQ_API_BASE || siteBase).replace(/\/$/, "");
const adminEmail = process.env.ADMIN_EMAIL;
const adminPassword = process.env.ADMIN_PASSWORD;
const screenshotDir = resolve("artifacts", "screenshots");
const publicOnly = process.argv.includes("--public-only");
if (!publicOnly && (!adminEmail || !adminPassword)) throw new Error("ADMIN_EMAIL and ADMIN_PASSWORD are required to verify admin actions. Use --public-only for public UI checks.");

const chromeCandidates = [
  process.env.CHROME_PATH,
  "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
  "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe",
  "C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe",
  "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
].filter(Boolean);

const pageChecks = [
  ["home", "/", "Bring in customers. Simplify daily work.", '[data-testid="hero-cta-contact"]'],
  ["portfolio", "/portfolio", "Work that earns attention.", '[data-testid="portfolio-filter-all"]'],
  ["case-study", "/portfolio/apexmetrics-saas-dashboard", "ApexMetrics SaaS Dashboard", '[data-testid="case-live"]'],
  ["case-study-missing", "/portfolio/does-not-exist", "PROJECT NOT FOUND", '[data-testid="not-found-back"]'],
  ["about", "/about", "The person behind the pixels.", '[data-testid="about-contact"]'],
  ["services", "/services", "Everything your site needs. One roof.", '[data-testid="services-contact"]'],
  ["contact", "/contact", "Let’s build yours.", '[data-testid="contact-form"]'],
  ["admin-login", "/admin", "Welcome back.", '[data-testid="admin-login-submit"]'],
];

const sleep = (milliseconds) => new Promise((resolvePromise) => setTimeout(resolvePromise, milliseconds));

async function fileExists(path) {
  try {
    const { access } = await import("node:fs/promises");
    await access(path);
    return true;
  } catch {
    return false;
  }
}

async function findChrome() {
  for (const candidate of chromeCandidates) if (await fileExists(candidate)) return candidate;
  throw new Error("Chrome or Edge was not found. Set CHROME_PATH to a Chromium executable.");
}

class CdpClient {
  constructor(url) {
    this.nextId = 1;
    this.pending = new Map();
    this.socket = new WebSocket(url);
    this.ready = new Promise((resolveReady, rejectReady) => {
      this.socket.addEventListener("open", resolveReady, { once: true });
      this.socket.addEventListener("error", rejectReady, { once: true });
    });
    this.socket.addEventListener("message", (event) => {
      const message = JSON.parse(event.data.toString());
      if (!message.id) return;
      const pending = this.pending.get(message.id);
      if (!pending) return;
      this.pending.delete(message.id);
      if (message.error) pending.reject(new Error(message.error.message));
      else pending.resolve(message.result);
    });
  }

  async send(method, params = {}) {
    await this.ready;
    const id = this.nextId++;
    const response = new Promise((resolveResponse, rejectResponse) => this.pending.set(id, { resolve: resolveResponse, reject: rejectResponse }));
    this.socket.send(JSON.stringify({ id, method, params }));
    return response;
  }

  close() {
    this.socket.close();
  }
}

async function waitFor(check, label, timeout = 12000) {
  const started = Date.now();
  while (Date.now() - started < timeout) {
    try {
      if (await check()) return;
    } catch (error) {
      if (!/Inspected target navigated or closed|Execution context was destroyed/i.test(error.message)) throw error;
    }
    await sleep(150);
  }
  throw new Error(`Timed out waiting for ${label}`);
}

async function openTarget(port) {
  const endpoint = `http://127.0.0.1:${port}`;
  await waitFor(async () => {
    try {
      return (await fetch(`${endpoint}/json/version`)).ok;
    } catch {
      return false;
    }
  }, "the browser debugging endpoint", 20000);
  const response = await fetch(`${endpoint}/json/new?${encodeURIComponent("about:blank")}`, { method: "PUT" });
  if (!response.ok) throw new Error(`Could not create browser target: ${response.status}`);
  return response.json();
}

async function evaluate(client, expression) {
  const result = await client.send("Runtime.evaluate", { expression, awaitPromise: true, returnByValue: true });
  if (result.exceptionDetails) {
    const detail = result.exceptionDetails.exception?.description || result.exceptionDetails.text || "Browser evaluation failed";
    throw new Error(detail);
  }
  return result.result.value;
}

async function navigate(client, path) {
  await client.send("Page.navigate", { url: `${siteBase}${path}` });
  await waitFor(() => evaluate(client, 'document.readyState === "complete"'), `${path} to load`);
  await sleep(1100);
}

async function assertPage(client, name, path, expectedHeading, criticalSelector) {
  await navigate(client, path);
  try {
    await waitFor(
      () => evaluate(client, `Boolean(document.querySelector("h1"))`),
      `${name} heading`,
    );
  } catch (error) {
    const diagnostics = await evaluate(client, `({ path: location.pathname, body: document.body.innerText.slice(0, 500), main: document.querySelector("main")?.className || "missing" })`);
    throw new Error(`${error.message}. Browser state: ${JSON.stringify(diagnostics)}`);
  }
  const state = await evaluate(client, `(() => {
    const normalize = (value) => value.replace(/\\s+/g, " ").trim();
    const heading = document.querySelector("h1");
    const critical = document.querySelector(${JSON.stringify(criticalSelector)});
    const badImages = [...document.images].filter((image) => {
      const style = getComputedStyle(image);
      const box = image.getBoundingClientRect();
      const inViewport = box.bottom > 0 && box.top < innerHeight && box.right > 0 && box.left < innerWidth;
      return inViewport && style.display !== "none" && image.complete && image.naturalWidth === 0;
    }).map((image) => image.currentSrc || image.src);
    return {
      heading: normalize(heading?.getAttribute("aria-label") || heading?.textContent || ""),
      headingClipped: heading ? heading.getBoundingClientRect().left + heading.scrollWidth > innerWidth + 1 || heading.getBoundingClientRect().left < -1 : true,
      headingMetrics: heading ? { scrollWidth: heading.scrollWidth, clientWidth: heading.clientWidth, left: heading.getBoundingClientRect().left, right: heading.getBoundingClientRect().right, viewport: innerWidth } : null,
      criticalVisible: Boolean(critical && critical.getBoundingClientRect().width > 0 && critical.getBoundingClientRect().height > 0),
      overflow: document.documentElement.scrollWidth - window.innerWidth,
      badImages,
    };
  })()`);
  if (!state.heading.includes(expectedHeading)) throw new Error(`${name} heading was ${state.heading}`);
  if (state.headingClipped) throw new Error(`${name} heading is clipped by the viewport: ${JSON.stringify(state.headingMetrics)}`);
  if (!state.criticalVisible) throw new Error(`${name} critical control is not visible`);
  if (state.overflow > 1) throw new Error(`${name} has ${state.overflow}px horizontal overflow`);
  if (state.badImages.length) throw new Error(`${name} has broken images: ${state.badImages.join(", ")}`);
}

async function capture(client, name, viewportName) {
  const result = await client.send("Page.captureScreenshot", { format: "png", fromSurface: true, captureBeyondViewport: false });
  await writeFile(join(screenshotDir, `${viewportName}-${name}.png`), Buffer.from(result.data, "base64"));
  console.log(`PASS  ${viewportName}/${name}`);
}

async function setInput(client, selector, value) {
  await evaluate(client, `(() => {
    const element = document.querySelector(${JSON.stringify(selector)});
    if (!element) throw new Error(${JSON.stringify(`Missing input: ${selector}`)});
    const prototype = Object.getPrototypeOf(element);
    Object.getOwnPropertyDescriptor(prototype, "value").set.call(element, ${JSON.stringify(value)});
    element.dispatchEvent(new Event("input", { bubbles: true }));
    element.dispatchEvent(new Event("change", { bubbles: true }));
  })()`);
}

async function click(client, selector) {
  await evaluate(client, `(() => {
    const element = document.querySelector(${JSON.stringify(selector)});
    if (!element) throw new Error(${JSON.stringify(`Missing control: ${selector}`)});
    element.click();
  })()`);
}

async function setCheckbox(client, selector, checked) {
  await evaluate(client, `(() => {
    const element = document.querySelector(${JSON.stringify(selector)});
    if (!element) throw new Error(${JSON.stringify(`Missing checkbox: ${selector}`)});
    if (element.checked !== ${Boolean(checked)}) element.click();
  })()`);
}

async function verifyHomeInteractions(client, viewport) {
  await waitFor(() => evaluate(client, `(() => {
    const examples = [...document.querySelectorAll('.hero-examples img')];
    return examples.length === 2 && examples.every((image) => image.complete && image.naturalWidth > 0);
  })()`), "both hero project previews load");
  const state = await evaluate(client, `(() => {
    const tools = document.querySelector(".tool-strip");
    return {
      toolNames: [...tools.querySelectorAll('.tool-run:not([aria-hidden]) li')].map((item) => item.textContent),
      toolControls: tools?.querySelectorAll("button").length,
      hasFadedTools: getComputedStyle(tools.querySelector(".tool-list")).maskImage.includes("linear-gradient"),
      toolsAreUnboxed: getComputedStyle(tools.querySelector(".tool-list li")).borderTopWidth === "0px",
      toolPaths: tools?.querySelectorAll(".tool-route-fill").length,
      toolTips: tools?.querySelectorAll(".tool-route-tip").length,
      hasOtherMovingLines: Boolean(document.querySelector(".ui-route-fill, .process-rail-track > span, .scroll-progress")),
      optimizedHero: [...document.querySelectorAll(".hero-examples img")].every((image) => /\.(avif|webp)$/.test(image.currentSrc)),
      earlyWorkPreviews: document.querySelectorAll(".work-track img").length,
      hasLocation: document.querySelector('.hero-location')?.textContent.includes('Colombo, Sri Lanka'),
      hasContactLink: document.querySelector('[data-testid="hero-cta-contact"]')?.getAttribute('href') === '/contact',
      ctaBeams: document.querySelectorAll(".has-border-beam > .border-beam--orbit[aria-hidden=true]").length,
      hasScrollArrow: Boolean(document.querySelector(".hero-scroll-link")),
      introHeadingSize: parseFloat(getComputedStyle(document.querySelector("#meet-kavin")).fontSize),
      serviceLinks: document.querySelectorAll(".studio-service-card[href*='/services#']").length,
      hasServiceDiagrams: document.querySelectorAll(".studio-service-card .diagram-connector").length === 8,
    };
  })()`);
  if (state.toolNames.length !== 16 || new Set(state.toolNames).size !== 16 || state.toolControls !== 0 || !state.hasFadedTools || !state.toolsAreUnboxed || state.toolPaths !== 1 || !state.hasLocation || !state.hasContactLink) throw new Error(`Hero or tools verification failed: ${JSON.stringify(state)}`);
  if (state.toolTips !== 1 || state.hasOtherMovingLines || !state.optimizedHero) throw new Error(`Motion or preview optimization verification failed: ${JSON.stringify(state)}`);
  if (viewport.mobile && state.earlyWorkPreviews > 0) throw new Error("The mobile page mounted carousel images before the gallery was near the viewport");
  if (state.serviceLinks !== 8 || !state.hasServiceDiagrams) throw new Error("Services are missing linked diagrams");
  if (state.ctaBeams !== 3 || state.hasScrollArrow || state.introHeadingSize < 18) throw new Error(`Homepage CTA or heading verification failed: ${JSON.stringify(state)}`);
  const faqStretches = await evaluate(client, `new Promise((resolve) => {
    const closing = document.querySelector('#faq-question-0 .faq-toggle');
    const next = document.querySelector('#faq-question-4');
    const opening = next.querySelector('.faq-toggle');
    const stretched = (toggle) => {
      const { a, d } = new DOMMatrixReadOnly(getComputedStyle(toggle, '::before').transform);
      return a > 1.12 && d < .9;
    };
    next.click();
    const start = performance.now();
    const sample = () => {
      if (stretched(closing) && stretched(opening)) resolve(true);
      else if (performance.now() - start > 600) resolve(false);
      else requestAnimationFrame(sample);
    };
    requestAnimationFrame(sample);
  })`);
  if (!faqStretches) throw new Error("The FAQ circles should stretch as answers open and close");
  await waitFor(() => evaluate(client, `document.querySelector('#faq-question-4')?.getAttribute('aria-expanded') === 'true'`), "FAQ changes answers");
  await waitFor(() => evaluate(client, `(() => {
    const settled = (id, expectedRotation) => {
      const toggle = document.querySelector('#' + id + ' .faq-toggle');
      const stem = toggle.querySelector('.faq-toggle-stem');
      const rotation = new DOMMatrixReadOnly(getComputedStyle(stem).transform).b;
      const circle = new DOMMatrixReadOnly(getComputedStyle(toggle, '::before').transform);
      return rotation === expectedRotation && circle.isIdentity;
    };
    return settled('faq-question-0', 0) && settled('faq-question-4', 1);
  })()`), "the FAQ controls settle back into circles with a plus and minus");

  const fill = `(1 - Number.parseFloat(getComputedStyle(document.querySelector('.tool-route-fill')).strokeDashoffset))`;
  await evaluate(client, `window.scrollTo({top: 0, behavior: 'instant'})`);
  await waitFor(() => evaluate(client, `${fill} < 0.85`), "the tools path starts partially filled");
  await evaluate(client, `(() => {
    const route = document.querySelector('.tool-strip-heading');
    window.scrollTo({top: scrollY + route.getBoundingClientRect().top - innerHeight * 0.4, behavior: 'instant'});
  })()`);
  await waitFor(() => evaluate(client, `${fill} > 0.98`), "the single tools path fills to its right endpoint");
  await evaluate(client, `window.scrollTo({top: 0, behavior: 'instant'})`);
  await waitFor(() => evaluate(client, `${fill} < 0.85`), "the tools path retracts when scrolling back");
  const toolsTrack = `document.querySelector('.tool-list')`;
  const marqueeOffset = `Math.abs(new DOMMatrixReadOnly(getComputedStyle(document.querySelector('.tool-runs')).transform).m41)`;
  await evaluate(client, `${toolsTrack}.scrollIntoView({block: 'center', behavior: 'instant'})`);
  const offsetStart = await evaluate(client, marqueeOffset);
  await waitFor(() => evaluate(client, `${marqueeOffset} > ${offsetStart} + 8 && ${toolsTrack}.scrollLeft === 0`), "the tools carousel moves without changing the native scroll offset");
  const toolsFocused = await evaluate(client, `(() => {
    const track = ${toolsTrack};
    track.focus({preventScroll: true});
    return document.activeElement === track;
  })()`);
  if (!toolsFocused) throw new Error("The tools carousel could not receive keyboard focus");
  await sleep(75);
  const scrollAtFocus = await evaluate(client, `${toolsTrack}.scrollLeft`);
  await sleep(250);
  const scrollAfterFocus = await evaluate(client, `${toolsTrack}.scrollLeft`);
  if (Math.abs(scrollAfterFocus - scrollAtFocus) > 1 || await evaluate(client, marqueeOffset) !== 0) throw new Error("The tools carousel keeps moving after focus");
  await client.send("Input.dispatchKeyEvent", { type: "rawKeyDown", key: "ArrowRight", code: "ArrowRight", windowsVirtualKeyCode: 39 });
  await client.send("Input.dispatchKeyEvent", { type: "keyUp", key: "ArrowRight", code: "ArrowRight", windowsVirtualKeyCode: 39 });
  await waitFor(() => evaluate(client, `${toolsTrack}.scrollLeft > ${scrollAtFocus} + 8`), "the focused tools carousel scrolls with the keyboard");

  const multipleProjects = await evaluate(client, `Boolean(document.querySelector('[aria-label="Next project"]'))`);
  if (multipleProjects) {
    const caseLink = `.work-caption a[href]`;
    const first = await evaluate(client, `document.querySelector(${JSON.stringify(caseLink)}).getAttribute('href')`);
    await click(client, '[aria-label="Next project"]');
    await waitFor(() => evaluate(client, `document.querySelector(${JSON.stringify(caseLink)}).getAttribute('href') !== ${JSON.stringify(first)}`), "the next case study");
    await waitFor(() => evaluate(client, `(() => {
      const track = document.querySelector('.work-track');
      const slide = track.querySelector('[data-current="true"]');
      const centered = Math.abs(slide.offsetLeft + slide.offsetWidth / 2 - track.scrollLeft - track.clientWidth / 2) < 2;
      return centered && track.scrollLeft > 10 && slide.querySelector('a').getAttribute('href') === document.querySelector(${JSON.stringify(caseLink)}).getAttribute('href');
    })()`), "the centered project and its caption agree");
  }

  await evaluate(client, `document.querySelector('#selected-work').scrollIntoView({block: 'start', behavior: 'instant'})`);
  await waitFor(() => evaluate(client, `Math.abs(document.querySelector('#selected-work').getBoundingClientRect().top - 100) < 10`), "selected work clears the masthead");
  if (multipleProjects) {
    await waitFor(() => evaluate(client, `(() => {
      const preview = document.querySelector('.work-slide[data-current="true"] img');
      return preview?.complete && preview.naturalWidth > 0;
    })()`), "the selected project preview loads");
    await evaluate(client, "document.querySelector('#selected-work').blur()");
    await capture(client, "selected-work", viewport.name);
  }
  await waitFor(() => evaluate(client, `getComputedStyle(document.querySelector('.studio-intro-copy span')).color === 'rgb(8, 122, 118)'`), "intro text uses its accent color");

  const sticky = await evaluate(client, `(() => {
    const preview = document.querySelector('.feature-sticky');
    const rail = document.querySelector('.process-rail');
    return { preview: preview ? getComputedStyle(preview).position : null, rail: getComputedStyle(rail).position, railDisplay: getComputedStyle(rail).display };
  })()`);
  if (!viewport.mobile && (sticky.rail !== "sticky" || (sticky.preview && sticky.preview !== "sticky"))) throw new Error("Desktop sticky storytelling is unavailable");
  if (viewport.mobile && (sticky.railDisplay !== "none" || (sticky.preview && sticky.preview !== "static"))) throw new Error("Mobile storytelling did not stack");

  if (!viewport.mobile) {
    await evaluate(client, `(() => {
      const design = document.querySelector('#process-design');
      window.scrollTo({top: scrollY + design.getBoundingClientRect().top - 225, behavior: 'instant'});
    })()`);
    await waitFor(() => evaluate(client, `(() => {
      const design = document.querySelector('#process-design');
      return design.getBoundingClientRect().top > 170 && design.dataset.active === 'true' && Boolean(design.querySelector('.border-beam--stage'));
    })()`), "the process highlights Design at the earlier reading position");
    await click(client, '.process-rail a[href$="#process-build"]');
    await waitFor(() => evaluate(client, `document.activeElement?.id === 'process-build' && document.querySelector('.process-rail a[href$="#process-build"]')?.getAttribute('aria-current') === 'step'`), "the process rail tracks the build step");
  }

  await click(client, 'a[href="/services#custom-apps"]');
  await waitFor(() => evaluate(client, `location.pathname === '/services' && document.activeElement?.id === 'custom-apps'`), "the linked service receives focus across routes");
  await navigate(client, "/");
}

async function verifyServiceMotion(client, viewport, reduced) {
  const card = `document.querySelector('a[href="/services#custom-apps"]')`;
  const part = `${card}.querySelector('.diagram-action')`;
  const hasMotion = await evaluate(client, `[...document.querySelectorAll('.studio-service-card[href*="/services#"]')].every((link) => link.querySelector('.diagram-action'))`);
  if (!hasMotion) throw new Error("A service card is missing its illustration interaction");
  if (await evaluate(client, `Boolean(document.querySelector('.service-diagram filter'))`)) throw new Error("A service illustration still renders an SVG filter");

  const resting = await evaluate(client, `getComputedStyle(${part}).transform`);
  await evaluate(client, `${card}.scrollIntoView({block: 'center', behavior: 'instant'});${card}.focus({preventScroll: true});`);
  await waitFor(() => evaluate(client, `getComputedStyle(${part}).stroke === 'rgb(8, 122, 118)'`), "the service illustration highlights on keyboard focus");
  const changed = `getComputedStyle(${part}).transform !== ${JSON.stringify(resting)}`;
  if (reduced) {
    if (await evaluate(client, changed)) throw new Error("The service illustration moves with reduced motion enabled");
  } else {
    await waitFor(() => evaluate(client, changed), "the service illustration moves on keyboard focus");
  }
  await evaluate(client, `${card}.blur()`);
  await waitFor(() => evaluate(client, `!(${changed}) && getComputedStyle(${part}).stroke !== 'rgb(8, 122, 118)'`), "the illustration returns to rest after focus leaves");

  if (!reduced && !viewport.mobile) {
    const point = await evaluate(client, `(() => {
      const box = ${card}.getBoundingClientRect();
      return {x: box.x + box.width / 2, y: box.y + box.height / 2};
    })()`);
    await client.send("Input.dispatchMouseEvent", {type: "mouseMoved", ...point});
    await waitFor(() => evaluate(client, `(${changed}) && getComputedStyle(${part}).stroke === 'rgb(8, 122, 118)'`), "the service illustration reacts to pointer hover");
    await capture(client, "service-interaction", viewport.name);
    await client.send("Input.dispatchMouseEvent", {type: "mouseMoved", x: 0, y: 0});
  }
  await evaluate(client, "window.scrollTo({top: 0, behavior: 'instant'})");
}

async function verifyClosingAction(client, viewport, reduced) {
  const link = `document.querySelector('.contact-cta[href="/contact"]')`;
  const arrowStyle = `getComputedStyle(document.querySelector('.contact-cta-arrow[aria-hidden="true"]'))`;
  const idle = await evaluate(client, `${arrowStyle}.backgroundColor`);
  const focused = await evaluate(client, `(() => {
    const link = ${link};
    link.scrollIntoView({block: 'center', behavior: 'instant'});
    link.focus({preventScroll: true});
    return link.matches(':focus-visible');
  })()`);
  if (!focused) throw new Error("The closing CTA lost its keyboard focus indicator");
  await sleep(250);
  const focusedColor = await evaluate(client, `${arrowStyle}.backgroundColor`);
  if (focusedColor === idle) throw new Error("The closing CTA lacks its focus accent");
  const beamAnimation = await evaluate(client, `getComputedStyle(${link}.querySelector('.border-beam--orbit'), '::before').animationName`);
  if (beamAnimation !== (reduced ? "none" : "cta-border-sweep")) throw new Error("The closing CTA beam does not match the motion preference");
  if (reduced && await evaluate(client, `${arrowStyle}.transitionDuration !== '0s'`)) throw new Error("The CTA transitions with reduced motion enabled");
  await evaluate(client, `${link}.blur()`);
  if (reduced || viewport.mobile) {
    await evaluate(client, "window.scrollTo({top: 0, behavior: 'instant'})");
    return;
  }
  const point = await evaluate(client, `(() => {
    const link = document.querySelector('.contact-cta');
    link.scrollIntoView({block: 'center', behavior: 'instant'});
    const box = link.getBoundingClientRect();
    return { x: box.x + box.width / 2, y: box.y + box.height / 2 };
  })()`);
  await waitFor(() => evaluate(client, `getComputedStyle(document.querySelector('.studio-contact')).opacity === '1'`), "the closing CTA is visible");
  await client.send("Input.dispatchMouseEvent", {type: "mouseMoved", ...point});
  await sleep(1650);
  if (await evaluate(client, `${arrowStyle}.backgroundColor`) !== focusedColor) throw new Error("The CTA accent disappeared while hovered");
  await capture(client, "contact-cta", viewport.name);
  await client.send("Input.dispatchMouseEvent", {type: "mouseMoved", x: 0, y: 0});
  await evaluate(client, `window.scrollTo({top: 0, behavior: 'instant'})`);
}

async function verifyCaseGallery(client, mobile) {
  const state = await evaluate(client, `(() => {
    const gallery = document.querySelector(".case-gallery");
    const items = [...document.querySelectorAll(".gallery-item")];
    return { display: gallery ? getComputedStyle(gallery).display : "", widths: items.map((item) => Math.round(item.getBoundingClientRect().width)) };
  })()`);
  if (state.display !== "grid" || state.widths.length < 2) throw new Error(`Case gallery verification failed: ${JSON.stringify(state)}`);
  if (mobile && Math.abs(state.widths[0] - state.widths[1]) > 2) throw new Error(`Mobile gallery did not collapse evenly: ${JSON.stringify(state.widths)}`);
  if (!mobile && state.widths[0] <= state.widths[1]) throw new Error(`Desktop gallery did not keep the 7/5 layout: ${JSON.stringify(state.widths)}`);

  const coverSupportsAvif = await evaluate(client, `Boolean(document.querySelector('.case-cover source[type="image/avif"]'))`);
  if (coverSupportsAvif) {
    await waitFor(() => evaluate(client, `(() => {
      const cover = document.querySelector('.case-cover img');
      return cover?.complete && cover.naturalWidth > 0 && cover.currentSrc.endsWith('.avif');
    })()`), "the case-study cover loads its responsive AVIF");
  }
  const optimizedDetails = await evaluate(client, `[...document.querySelectorAll('.case-gallery img')].filter((image) => image.srcset.includes('.webp')).map((image) => image.alt)`);
  for (const alt of optimizedDetails) {
    await evaluate(client, `[...document.querySelectorAll('.case-gallery img')].find((image) => image.alt === ${JSON.stringify(alt)}).scrollIntoView({block: 'center', behavior: 'instant'})`);
    await waitFor(() => evaluate(client, `(() => {
      const image = [...document.querySelectorAll('.case-gallery img')].find((item) => item.alt === ${JSON.stringify(alt)});
      return image?.complete && image.naturalWidth > 0 && /\\.(avif|webp)$/.test(image.currentSrc);
    })()`), "the case gallery loads a modern image variant");
  }
  if (optimizedDetails.length) await evaluate(client, "window.scrollTo({top: 0, behavior: 'instant'})");
}

async function verifyContactPreview(client) {
  await client.send("Emulation.setTimezoneOverride", { timezoneId: "Asia/Colombo" });
  await navigate(client, "/contact");
  await waitFor(() => evaluate(client, `Boolean(document.querySelector('[data-testid="contact-name"]'))`), "contact form inputs");
  await waitFor(() => evaluate(client, `document.querySelector('#contact-form-error') === null && document.querySelector('[data-testid="contact-budget-currency"]')?.value === 'LKR'`), "Colombo defaults to LKR");
  await setInput(client, '[data-testid="contact-name"]', "Kavin verification");
  await setInput(client, '[data-testid="contact-brief"]', "A fast portfolio with a clear project path.");
  await click(client, 'input[name="projectType"][value="Business Site"]');
  await setInput(client, '[data-testid="contact-budget"]', "2.500,50");
  await setInput(client, '[data-testid="contact-budget-currency"]', "EUR");
  await waitFor(
    () => evaluate(client, `(() => {
      const preview = document.querySelector('[data-testid="whatsapp-preview"]')?.textContent ?? '';
      const selector = document.querySelector('.budget-currency-select');
      return ['Kavin verification', 'Project type: Business Site', 'Budget: EUR 2.500,50'].every((line) => preview.includes(line))
        && document.querySelector('.budget-currency-value')?.textContent === 'EUR'
        && getComputedStyle(selector).opacity === '0';
    })()`),
    "the live WhatsApp preview reflects the chosen project type and currency",
  );
  await client.send("Emulation.setTimezoneOverride", { timezoneId: "" });
}

async function verifyAdmin(client, viewportName) {
  const verificationSlug = `browser-verification-${viewportName}`;
  await navigate(client, "/admin");
  await setInput(client, "#admin-email", adminEmail);
  await setInput(client, "#admin-password", adminPassword);
  await click(client, '[data-testid="admin-login-submit"]');
  await waitFor(() => evaluate(client, 'location.pathname === "/admin/dashboard"'), "admin dashboard", 15000);
  await waitFor(
    () => evaluate(client, `document.querySelector('[data-testid="admin-db-health"]')?.textContent.includes("Connected")`),
    "connected database badge",
    15000,
  );
  const overflow = await evaluate(client, "document.documentElement.scrollWidth - window.innerWidth");
  if (overflow > 1) throw new Error(`admin projects has ${overflow}px horizontal overflow`);
  await capture(client, "admin-projects", viewportName);

  await click(client, '[data-testid="admin-add-project"]');
  await waitFor(() => evaluate(client, 'Boolean(document.querySelector("[role=dialog]"))'), "project modal");
  await capture(client, "admin-project-modal", viewportName);
  await setInput(client, '[data-testid="admin-project-title"]', "Browser Verification Project");
  await setInput(client, '[data-testid="admin-project-slug"]', verificationSlug);
  await setInput(client, '[data-testid="admin-project-category"]', "Custom Apps & Fixing");
  await setInput(client, '[data-testid="admin-project-year"]', "2026");
  await setInput(client, '[data-testid="admin-project-description"]', "Temporary project created by the browser verification flow.");
  await setInput(client, '[data-testid="admin-project-image"]', "https://images.unsplash.com/photo-1551288049-bebda4e38f71?crop=entropy&cs=srgb&fm=jpg&q=85");
  await setInput(client, '[data-testid="admin-project-live"]', "https://browser-verification.kavinhq.com");
  await setInput(client, '[data-testid="admin-project-stack"]', "React, FastAPI");
  await setInput(client, '[data-testid="admin-project-order"]', "99");
  await setInput(client, '[data-testid="admin-project-gallery"]', "https://images.unsplash.com/photo-1551288049-bebda4e38f71?crop=entropy&cs=srgb&fm=jpg&q=85");
  await setInput(client, '[data-testid="admin-project-story"]', "Verification challenge.\n\nVerification result.");
  await setCheckbox(client, '[data-testid="admin-project-featured"]', false);
  await click(client, '[data-testid="admin-project-save"]');
  await waitFor(() => evaluate(client, `Boolean(document.querySelector('[data-testid="admin-delete-${verificationSlug}"]'))`), "created project row", 15000);

  await click(client, `[data-testid="admin-edit-${verificationSlug}"]`);
  await waitFor(() => evaluate(client, 'Boolean(document.querySelector("[role=dialog]"))'), "edit project modal");
  await setInput(client, '[data-testid="admin-project-title"]', "Browser Verification Project Updated");
  await click(client, '[data-testid="admin-project-save"]');
  await waitFor(() => evaluate(client, `[...document.querySelectorAll(".admin-project-row h3")].some((item) => item.textContent.includes("Updated"))`), "updated project row", 15000);

  await click(client, `[data-testid="admin-delete-${verificationSlug}"]`);
  const armedLabel = await evaluate(client, `document.querySelector('[data-testid="admin-delete-${verificationSlug}"]')?.textContent || ""`);
  if (!armedLabel.includes("Confirm delete")) throw new Error("Project deletion did not require confirmation");
  await click(client, `[data-testid="admin-delete-${verificationSlug}"]`);
  await waitFor(() => evaluate(client, `!document.querySelector('[data-testid="admin-delete-${verificationSlug}"]')`), "deleted project row", 15000);

  await click(client, '[data-testid="admin-tab-settings"]');
  await waitFor(() => evaluate(client, 'Boolean(document.querySelector(\'[data-testid="admin-settings-form"]\'))'), "settings tab");
  await capture(client, "admin-settings", viewportName);
  await click(client, '[data-testid="admin-settings-save"]');
  await sleep(400);
  await click(client, '[data-testid="admin-logout"]');
  await waitFor(() => evaluate(client, 'location.pathname === "/admin"'), "admin logout", 10000);
}

async function verifyViewport(chromePath, viewport) {
  const userDataDir = join(tmpdir(), `kavinhq-browser-${viewport.name}-${process.pid}`);
  const processHandle = spawn(chromePath, [
    "--headless=new",
    "--disable-gpu",
    "--no-first-run",
    "--no-default-browser-check",
    "--remote-allow-origins=*",
    `--remote-debugging-port=${viewport.port}`,
    `--user-data-dir=${userDataDir}`,
    "about:blank",
  ], { stdio: "ignore", windowsHide: true });
  let client;
  let verificationError;

  try {
    const target = await openTarget(viewport.port);
    client = new CdpClient(target.webSocketDebuggerUrl);
    await client.send("Page.enable");
    await client.send("Runtime.enable");
    await client.send("Network.enable");
    await client.send("Emulation.setFocusEmulationEnabled", { enabled: true });
    await client.send("Emulation.setDeviceMetricsOverride", {
      width: viewport.width,
      height: viewport.height,
      deviceScaleFactor: 1,
      mobile: viewport.mobile,
      screenWidth: viewport.width,
      screenHeight: viewport.height,
    });
    await client.send("Emulation.setTouchEmulationEnabled", { enabled: viewport.mobile, maxTouchPoints: viewport.mobile ? 5 : 1 });
    await client.send("Emulation.setEmulatedMedia", { features: [{ name: "prefers-reduced-motion", value: "no-preference" }] });

    for (const [name, path, heading, selector] of pageChecks) {
      await assertPage(client, name, path, heading, selector);
      if (name === "home") {
        if (await evaluate(client, `getComputedStyle(document.body).cursor === "none"`)) throw new Error("The redesigned public site should retain the native cursor");
        await verifyHomeInteractions(client, viewport);
        await verifyServiceMotion(client, viewport, false);
        await verifyClosingAction(client, viewport, false);
      }
      if (name === "case-study") await verifyCaseGallery(client, viewport.mobile);
      await capture(client, name, viewport.name);
    }

    await verifyContactPreview(client);
    await capture(client, "contact-live-preview", viewport.name);

    await client.send("Emulation.setEmulatedMedia", { features: [{ name: "prefers-reduced-motion", value: "reduce" }] });
    await navigate(client, "/");
    await waitFor(() => evaluate(client, 'Boolean(document.querySelector("h1"))'), "reduced-motion hero");
    const reducedVisible = await evaluate(client, `(() => { const h1 = document.querySelector("h1"); const box = h1?.getBoundingClientRect(); const path = document.querySelector('.tool-route-fill'); return Boolean(h1 && box.width > 0 && box.height > 0 && getComputedStyle(h1).opacity !== "0" && document.querySelectorAll('.hero-examples figure').length === 2 && path && getComputedStyle(path).strokeDasharray === 'none'); })()`);
    if (!reducedVisible) throw new Error("The hero and full tools path should be visible with reduced motion enabled");
    const reducedTools = await evaluate(client, `document.querySelectorAll('.tool-list .tool-run').length === 1 && document.querySelector('.tool-list').scrollLeft === 0`);
    if (!reducedTools) throw new Error("The tools carousel should show one stationary list with reduced motion enabled");
    const reducedFaq = await evaluate(client, `(() => {
      const toggle = document.querySelector('.faq-toggle');
      return getComputedStyle(toggle.querySelector('.faq-toggle-stem')).transitionDuration === '0s'
        && getComputedStyle(toggle, '::before').transitionDuration === '0s';
    })()`);
    if (!reducedFaq) throw new Error("The FAQ toggle moves with reduced motion enabled");
    await verifyServiceMotion(client, viewport, true);
    await verifyClosingAction(client, viewport, true);
    await capture(client, "home-reduced-motion", viewport.name);
    await client.send("Emulation.setEmulatedMedia", { features: [{ name: "prefers-reduced-motion", value: "no-preference" }] });

    if (!publicOnly) await verifyAdmin(client, viewport.name);
  } catch (error) {
    verificationError = error;
    throw error;
  } finally {
    let cleanupError;
    if (client && !publicOnly) {
      try {
        const cleanup = await evaluate(client, `(async () => {
          const response = await fetch(${JSON.stringify(`${apiBase}/api/projects`)}, { credentials: "include" });
          if (!response.ok) throw new Error("Project cleanup lookup failed with status " + response.status);
          const projects = await response.json();
          const temporary = projects.find((project) => project.slug === ${JSON.stringify(`browser-verification-${viewport.name}`)});
          if (!temporary) return { deleted: false };
          const deleted = await fetch(${JSON.stringify(`${apiBase}/api/projects/`)} + temporary.id, { method: "DELETE", credentials: "include" });
          if (!deleted.ok) throw new Error("Project cleanup delete failed with status " + deleted.status);
          return { deleted: true };
        })()`);
        if (cleanup?.deleted) console.log(`CLEANUP  ${viewport.name}/temporary-project`);
      } catch (error) {
        cleanupError = error;
      }
    }
    client?.close();
    processHandle.kill();
    await sleep(300);
    if (relative(tmpdir(), userDataDir) === `kavinhq-browser-${viewport.name}-${process.pid}`) {
      await rm(userDataDir, { recursive: true, force: true, maxRetries: 12, retryDelay: 150 });
    }
    if (cleanupError) {
      if (verificationError) console.error(`CLEANUP FAILED after verification error: ${cleanupError.message}`);
      else throw cleanupError;
    }
  }
}

await mkdir(screenshotDir, { recursive: true });
const chromePath = await findChrome();
const requestedViewport = process.env.KAVINHQ_VIEWPORT;
if (!requestedViewport || requestedViewport === "desktop") await verifyViewport(chromePath, { name: "desktop", width: 1440, height: 900, mobile: false, port: 9333 });
if (!requestedViewport || requestedViewport === "mobile") await verifyViewport(chromePath, { name: "mobile", width: 390, height: 844, mobile: true, port: 9334 });
console.log("Browser verification completed with responsive screenshots.");
