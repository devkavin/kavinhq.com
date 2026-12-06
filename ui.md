# KAVINHQ UI

This is the portable specification for the KAVINHQ public website. Copy this file to the root of a new project to recreate its appearance and interactions. Use that project’s actual name, work, contact details, and claims. Match the visual tokens, component structure, layouts, and motion here.

## Foundations

Use a pale paper canvas, white surfaces, navy text, and petrol teal for active states. Blue and lavender belong to the hero lighting. Use deep navy for the process section and footer. Leave wide margins and let project imagery carry the visual detail.

```css
:root {
  --paper: #f5f6f7;
  --surface: #fff;
  --ink: #101624;
  --muted: #505d69;
  --progress-muted: #626e7a;
  --line: #d5dae0;
  --accent: #087a76;
  --accent-soft: #e5f2ef;
  --night: #111a29;
  --night-text: #f3f7fa;
  --night-muted: #b6c3cf;
  --night-line: #405062;
  --night-accent: #79d8cf;
  --radius: 18px;
  --shell: 75rem;
  --gutter: clamp(1.125rem, 5vw, 4.5rem);
  --section-space: clamp(4.25rem, 8vw, 8.25rem);
  --sans: "Plus Jakarta Sans", system-ui, sans-serif;
  --mono: "JetBrains Mono", ui-monospace, monospace;
  --ease-out: cubic-bezier(.16, 1, .3, 1);
}
.shell { width: min(var(--shell), 100% - var(--gutter) * 2); margin-inline: auto; }
.section { margin-block: var(--section-space); }
```

Load Plus Jakarta Sans at weights 400, 500, 600, and 700 and JetBrains Mono at 400, 500, and 600 with `font-display: swap`. Body copy uses 400 at `1rem/1.65`. Navigation is 600 at `.9rem/1.2`. Section headings are 600 at `clamp(2.25rem, 5vw, 4.25rem)/1.07` with `-.06em` tracking. The centered home headline is 600 at `clamp(3.05rem, 6.4vw, 6.1rem)/1.045` with `-.06em` tracking and `.075em` extra space between words. Inner-page headlines use `-.058em` tracking and `.06em` extra word spacing. Use sentence case. Labels and counts use mono 500 at `.75rem/1.45` with `.045em` tracking.

Use a one-pixel border and the 18-pixel radius on standard cards. The project tray and process section use 24 pixels. Form fields, utility controls, and FAQ rows use 12–14 pixels. Space related elements by roughly 8–16 pixels, and use the section spacing token between major ideas. Reserve deep shadows for the floating header and a small lift on interactive surfaces.

## Shared components

| Component | Appearance and behavior |
| --- | --- |
| Floating masthead | Fixed across public pages, 12px from the top, 16px outer side margins, max width 80rem, height 65px and radius 22px. Use a nearly white translucent surface with 16px backdrop blur. Wordmark left, route links centered, primary CTA right. After 24px of scrolling, use 60px height, a stronger white surface and a subtle shadow. Mark the active route with teal type and a 4px dot. |
| Primary action | 48px minimum height, fully rounded navy fill, white 700 text, right-pointing arrow. “Start a project” leads to the project contact flow. Use blue-navy `#254057` and a light shadow on hover or focus. |
| Internal link | Teal text, arrow pointing right, underline that appears on hover or focus. Arrow shifts 3px horizontally in 220ms. |
| External and utility actions | Up-right arrow for external destinations and WhatsApp. Left/right controls move the carousel. Down jumps to content and up returns to the top. Plus/minus indicate disclosure. Icon-only controls have accessible names and a 44px target. |
| Dotted path | A 2px dotted neutral rule with 8px hollow milestones and a short solid teal segment. Use it to connect adjacent content or communicate progress. Dark sections use mint instead of petrol teal. |
| Cards | White surface, one-pixel border. A related illustration or image supplies the detail. Interactive cards get a teal border and restrained shadow on hover and keyboard focus. |
| Footer | Full-width navy with a large wordmark and teal suffix, one concise brand line, an Explore column and a Get in touch column. End with copyright, a dotted divider, and Back to top. The footer uses the same actions as the rest of the site. |

## Page structure

### Homepage

1. **Hero.** Center a small role label, a two-line headline, and a description no wider than 33.5rem. Place the main button and a quiet underlined portfolio link in one centered row. Use `clamp(39rem, 50vw, 47rem)` as the section’s minimum height. The light rays originate above the center and disappear before the end of the hero. A small down button jumps to selected work.
2. **Technology ticker.** Place the compact label between dotted rules. Use two identical groups for the seamless loop, hide the duplicate from assistive technology, and mask the first and last 9% of the viewport. The control pauses or resumes the loop and hover pauses it too. Static chips wrap when reduced motion is enabled.
3. **Introduction.** Use a narrow label and dotted path on the left, and large editorial copy with a quiet About link on the right. Body size is `clamp(1.9rem, 4.25vw, 3.6rem)/1.16`. Highlight the value statement in teal.
4. **Selected work.** Use a 24px white inset panel with a heading, dotted separator, and portfolio link. The native horizontal scroll track presents one centered 16:9 slide with neighboring images visible at the sides where available. Use 10% side padding, center snap, a project caption, position count, and separately named Previous and Next controls. Keep links and project data accurate. Use a single project without carousel controls, a quiet loading message, and a portfolio link when the featured list is empty or unavailable.
5. **Featured project.** Use a 1.05:1 grid with the case-study image, title, and link on the left and three feature cards on the right. The left column sticks at 6.5rem. A dotted vertical path joins the feature cards, which rise in individually as they enter view. KAVINHQ features Syllo when it appears in the project list.
6. **Services.** Use a six-track grid with two half-width cards in the first row and two rows of three one-third-width cards. Each has a title, internal arrow, a simple diagram, and one short description. Use an SVG viewBox of `0 0 236 95`, a 1.5px drawing stroke, 2/5 dashed connectors, and a 2.5px teal signal. Keep the signal partially drawn at rest and draw it along the connector over 550ms on hover or focus. The service card points to the corresponding anchored detail on the Services page, which reuses the diagram.
7. **How I work.** Use a 24px navy panel with a soft blue-navy gradient at the upper left. Put the title and introduction at the top, then a narrow stage rail beside four stacked cards. The rail sticks 7rem from the viewport top. Each card has a title, description, and concrete outcome. Cards start at 13.5rem tall, with a 1rem gap. The teal rail fills as the cards cross a reading line 116px from the top of the viewport, just below the header. Give the active card a mint border and faint mint wash.
8. **How I think.** Set the principles in three oversized lines beside brief supporting remarks. Use `clamp(2.15rem, 6.1vw, 5.5rem)`, a dotted rule, and color progress. KAVINHQ uses “Make it clear.”, “Build for speed.”, and “Keep it yours.” Follow with a simple three-item trust row using supported promises.
9. **FAQ and contact.** On desktop, put the heading and question link at left and an accordion at right. The first answer is initially open. Opening a different question closes the preceding one. Use an actual button with `aria-expanded` and `aria-controls`. A navy minus square marks the open answer. Follow with an inset contact strip, the main CTA, and the shared footer.

### Interior public pages

Keep the masthead, maximum width, type, buttons, navigation states, and footer. Use a left-aligned hero with a small label, sentence-case headline, and optional short description. Schedule the top padding at `clamp(8rem, 15vw, 11.5rem)` so the header never covers the headline. Portfolio uses filter pills and a two-column project grid. Case studies use real project imagery, light metadata and tech chips, and related-work cards. Services reuse the diagram language. About uses roomy text and grounded principles. Contact uses white fields, teal focus rings, and a preview that resembles the actual destination where the message opens.

## Motion recipes

Keep normal reading comfortable. Pair opacity with short translation. When entering a viewport, cards rise 28px to rest over 700ms with a 15% intersection threshold and run once. Route changes rise 18px and fade in over 420ms using the shared easing. Departures rise 8px and fade out over 160ms. The hero lines rise from 105% behind a mask over 820ms, with the first delay at 80ms and an added 100ms per line. The intro label, description, and actions use 16px rises over 580ms with 80ms, 320ms, and 420ms delays, respectively.

### Light rays

Render a transparent WebGL canvas behind the hero and keep a CSS layered radial/conic-gradient backdrop under it. Fade the canvas into view over 850ms after its first successful draw. Use a full-screen triangle and cap render resolution at 1.5× CSS pixels. Draw about 30 frames per second. Suspend rendering when the document is hidden or the canvas leaves the viewport. At context loss hide the canvas and return to the CSS backdrop, and recreate the renderer on context restore.

Use the following fragment calculations to match the signature beam pattern. `uSize` is the canvas pixel size and `uTime` is active elapsed seconds.

```glsl
precision mediump float;
uniform vec2 uSize;
uniform float uTime;
void main() {
  vec2 uv = gl_FragCoord.xy / uSize;
  float depth = 1.0 - uv.y;
  float time = uTime * 0.13;
  vec2 beam = vec2(
    (uv.x - 0.50 - 0.055 * sin(time * 0.65)) * uSize.x / uSize.y,
    depth + 0.24
  );
  float angle = atan(beam.x, beam.y);
  float wavering = angle + 0.014 * sin(time + angle * 6.0);
  float broad = pow(max(0.0, cos(wavering * 15.0 + sin(wavering * 4.0))), 2.6);
  float narrow = pow(max(0.0, cos(wavering * 32.0 - time * 0.38)), 5.0);
  float wash = exp(-1.4 * beam.x * beam.x);
  float fade = 1.0 - smoothstep(0.04, 0.98, depth);
  float coverage = wash * fade * (0.18 + 0.38 * broad + 0.22 * narrow);
  vec3 lavender = vec3(0.53, 0.64, 0.96);
  vec3 blue = vec3(0.32, 0.72, 0.92);
  float tint = 0.5 + 0.5 * sin(angle * 4.6 + time * 0.45);
  gl_FragColor = vec4(mix(lavender, blue, tint), coverage);
}
```

The canvas and fallback occupy the upper 98% of the hero with an additional CSS fade from 52% to 98%.

### Scroll, carousel, and disclosure

- Smooth wheel scrolling uses Lenis at duration 1.1. Let touch scroll natively. Apply 6.25rem scroll margin to anchors to clear the masthead. Give linked sections `tabindex="-1"` and move focus there with `preventScroll` before scrolling. Support both direct service URLs and same-page process links.
- Map scroll progress from the text crossing 86% of viewport height to its end crossing 45%. For word index `i` of `n`, start its blend at `i * 0.82 / n` and finish 0.18 later. Interpolate readable slate `#626e7a` toward navy or teal. Keep the text available as normal DOM text, and use the final color under reduced motion.
- The technology ticker translates a doubled strip by 50% over 48 seconds with linear timing. It does not move with reduced motion.
- The project carousel uses native swipes and CSS scroll snap, one slide per labeled control press, arrow-key navigation when the track has focus, and no autoplay. The active slide has full opacity. Adjacent slides rest at 74% opacity and 96.5% scale. Keep caption and control state tied to the centered slide. An endpoint control remains focusable, uses `aria-disabled`, and ignores activation beyond the end.
- The portfolio filter exposes the current choice with `aria-pressed`. With reduced motion, change the selected pill and project grid immediately. Use muted slate for project category and year on white cards.
- The FAQ animates its answer grid from `0fr` to `1fr` over 300ms using the shared easing. The collapsed answer is hidden from assistive technology. Controls remain usable with keyboard and touch.
- Preserve visible focus outlines, native cursors, a skip link, and meaningful accessible names. The operating system’s reduced-motion preference disables the shader, route translation, viewport rises, auto ticker, sticky storytelling columns, and animated button movement.

## Responsive checkpoints

| Width | Adaptation |
| --- | --- |
| Above 900px | Keep the featured-project and process grids sticky, with the reading content beside each pinned column. |
| At or below 900px | Stack the sticky stories and show the process cards in reading order. |
| At or below 860px | Replace the desktop navigation with a labeled menu button and a focus-trapped, Escape-dismissable navigation dialog. |
| At or below 720px | Stack the intro, FAQ, and principle layouts. Use two columns for the service cards. |
| At or below 620px | Stack the hero actions, use `clamp(2.5rem, 10.5vw, 3.8rem)` for the headline, reduce carousel padding to 6%, stack the project details and trust row, and use two footer columns beneath the brand. |
| At or below 480px | Use one service column and simplify process icon sizing. Ensure buttons and fields remain comfortable to use at 320px width. |

## Reference implementation and verification

For the closest reproduction, reuse the styles and components below when moving to a compatible React project. In a different stack, use the tokens, layout and motion recipes above with equivalent semantic markup.

- **Shared CSS:** `frontend/src/styles/public.css`. **Home CSS:** `frontend/src/styles/homepage.css`.
- **Structure:** `frontend/src/App.jsx`, `frontend/src/pages/HomePage.jsx`, and `frontend/src/components/layout/`.
- **Effects:** `frontend/src/components/home/LightRays.jsx`, `SelectedWork.jsx`, `Process.jsx`, `ServiceDiagram.jsx`, `Faq.jsx`, and `frontend/src/components/motion/`.
- **Behavior:** `frontend/src/hooks/useLenis.js` and `frontend/src/context/ReducedMotionContext.jsx`. The public application styles are scoped separately from the admin interface.
- Check desktop at 1440×900, mobile at 390×844, and a narrow 320px viewport. Check reduced motion and the CSS-only hero. Tab through links, switch carousel slides via buttons and keyboard, open and close the FAQ, and follow a deep link to a service. Confirm the sticky regions release at the end of their sections and the page stays within the viewport.
- In this repository, `npm test -- --run` from `frontend` checks component behavior. Run `node scripts/verify-ui.mjs --public-only` from the repository root with the site and a suitable read-only fixture API available for browser verification.

## Maintenance in every project

Copy this file as `ui.md` and add the following to each project’s `AGENTS.md` or equivalent contributor instructions:

> Read `ui.md` before changing the UI. Update it in the same change whenever UI is added, changed, or removed. Keep tokens, components, motion, interaction states, accessibility, and breakpoints aligned with what ships. Remove retired patterns from the guide.

Keep each project’s copy current and self-contained so it can be used to reproduce that project’s interface later.
