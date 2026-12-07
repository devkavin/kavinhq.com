# KAVINHQ UI

This is the portable specification for the KAVINHQ public website. Copy this file to the root of a new project to recreate its appearance and interactions. Use that project’s actual name, work, contact details, and claims. Match the visual tokens, component structure, layouts, and motion here.

## Foundations

Use a pale paper canvas, white surfaces, navy text, and petrol teal for active states and dotted routes. Use deep navy for the process section and footer. Leave wide margins and let real project imagery carry the visual detail, including in the hero.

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

Load Plus Jakarta Sans at weights 400, 500, 600, and 700 and JetBrains Mono at 400, 500, and 600 with `font-display: swap`. Body copy uses 400 at `1rem/1.65`. Navigation is 600 at `.9rem/1.2`. Section headings are 600 at `clamp(2.25rem, 5vw, 4.25rem)/1.07` with `-.06em` tracking. The home headline is 600 at `clamp(2.8rem, 5.15vw, 5.15rem)/1.06` with `-.06em` tracking and `.075em` extra space between words. Inner-page headlines use `-.058em` tracking and `.06em` extra word spacing. Use sentence case. Labels and counts use mono 500 at `.75rem/1.45` with `.045em` tracking.

Use a one-pixel border and the 18-pixel radius on standard cards. The project tray and process section use 24 pixels. Form fields, utility controls, and FAQ rows use 12–14 pixels. Space related elements by roughly 8–16 pixels, and use the section spacing token between major ideas. Reserve deep shadows for the floating header and a small lift on interactive surfaces.

## Shared components

| Component | Appearance and behavior |
| --- | --- |
| Floating masthead | Fixed across public pages, 12px from the top, 16px outer side margins, max width 80rem, height 65px and radius 22px. Use a nearly white translucent surface with 16px backdrop blur. Wordmark left, route links centered, primary CTA right. After 24px of scrolling, use 60px height, a stronger white surface and a subtle shadow. Mark the active route with teal type and a 4px dot. |
| Primary action | 48px minimum height, fully rounded navy fill, white 700 text, right-pointing arrow. “Discuss your project” in the hero and “Start a project” in the navigation lead to the project contact flow. Use blue-navy `#254057` and a light shadow on hover or focus. |
| Internal link | Teal text, arrow pointing right, underline that appears on hover or focus. Arrow shifts 3px horizontally in 220ms. |
| External and utility actions | Up-right arrow for external destinations and WhatsApp. Left/right controls move the project carousel. Down jumps to content and up returns to the top. Plus/minus indicate disclosure. Icon-only controls have accessible names and a 44px target. |
| Dotted path | A 2px dotted neutral track with 8px hollow endpoints. A solid teal fill and matching marker advance across the full track as the reader scrolls. Dark sections use mint. The decoration is hidden from assistive technology. |
| Cards | White surface, one-pixel border. A related illustration or image supplies the detail. Interactive cards get a teal border and restrained shadow on hover and keyboard focus. |
| Footer | Full-width navy with a large wordmark and teal suffix, one concise brand line, an Explore column and a Get in touch column. End with copyright, a dotted divider, and Back to top. The footer uses the same actions as the rest of the site. |

## Page structure

### Homepage

1. **Hero.** In a 1.5:1 desktop grid, start with a compact white location label with an 8px radius. Use mono text with “Web design & apps” in teal, a 5px teal dot, and “Colombo, Sri Lanka” in slate. State the business outcomes in a two-part headline, and put a direct contact action beside the portfolio link. Limit the description to 33.5rem and use `clamp(37rem, 48vw, 44rem)` as the section’s minimum height. Show a real business website and a real web app beside the copy. A small down button jumps to selected work.
2. **Tools.** Place “Tools I work with” under the shallow raised center of one continuous dotted route. Below it, show 16 tools as a single, unboxed row of muted sans-serif text. Cap the carousel at 66rem, use a soft mask at both edges, and remove the mask in forced-colors mode. The track auto-scrolls with a seamless loop and has no visible navigation or playback controls.
3. **Introduction.** Use a narrow label and dotted path on the left, and large editorial copy with a quiet About link on the right. Body size is `clamp(1.9rem, 4.25vw, 3.6rem)/1.16`. Highlight the value statement in teal.
4. **Selected work.** Use a 24px white inset panel with a heading, dotted separator, and portfolio link. The native horizontal scroll track presents one centered 16:9 slide with neighboring images visible at the sides where available. Use 10% side padding, center snap, a project caption, position count, and separately named Previous and Next controls. Keep links and project data accurate. Use a single project without carousel controls, a quiet loading message, and a portfolio link when the featured list is empty or unavailable.
5. **Featured project.** Use a 1.05:1 grid with the case-study image, title, and link on the left and three feature cards on the right. The left column sticks at 6.5rem. A dotted vertical path joins the feature cards, which rise in individually as they enter view. KAVINHQ features Syllo when it appears in the project list.
6. **Services.** Use a six-track grid with two half-width cards in the first row and two rows of three one-third-width cards. Each has a title, internal arrow, a simple diagram, and one short description. Use an SVG viewBox of `0 0 236 95`, a 1.5px drawing stroke, 2/5 dashed connectors, and a 2.5px teal signal. Keep the signal partially drawn at rest and draw it along the connector over 550ms on hover or focus. The service card points to the corresponding anchored detail on the Services page, which reuses the diagram.
7. **How I work.** Use a 24px navy panel with a soft blue-navy gradient at the upper left. Put the title and introduction at the top, then a narrow stage rail beside four stacked cards. The rail sticks 7rem from the viewport top. Each card has a title, description, and concrete outcome. Cards start at 13.5rem tall, with a 1rem gap. The teal rail fills as the cards cross a reading line 116px from the top of the viewport, just below the header. Give the active card a mint border and faint mint wash.
8. **How I think.** Set the principles in three oversized lines beside brief supporting remarks. Use `clamp(2.15rem, 6.1vw, 5.5rem)`, a dotted rule, and color progress. KAVINHQ uses “Make it clear.”, “Build for speed.”, and “Keep it yours.” Follow with a simple three-item trust row using supported promises.
9. **FAQ and contact.** On desktop, put the heading and question link at left and an accordion at right. The first answer is initially open. Opening a different question closes the preceding one. Use an actual button with `aria-expanded` and `aria-controls`. A navy minus square marks the open answer. Follow with an inset contact strip, the main CTA, and the shared footer.

### Interior public pages

Keep the masthead, maximum width, type, buttons, navigation states, and footer. Use a left-aligned hero with a small label, sentence-case headline, and optional short description. Schedule the top padding at `clamp(8rem, 15vw, 11.5rem)` so the header never covers the headline. Portfolio uses filter pills and a two-column project grid. Case studies use real project imagery, light metadata and tech chips, and related-work cards. Services reuse the diagram language. About uses roomy text and grounded principles. Contact uses white fields, teal focus rings, and a preview that resembles the actual destination where the message opens.

### Contact form

- Present project type as a labeled group of single-choice tiles. Keep the native radio semantics, teal selected state, visible keyboard focus, and a “Not sure yet” option. Use three columns on desktop and two at 480px and below.
- Put an optional text input for the budget amount beside a compact currency selector in one outlined field. Preserve the visitor’s typed separators and decimal notation. Show the ISO code in the compact control and the currency name alongside each code in the native menu.
- Suggest a currency from the device time zone first and the browser’s explicit locale region second. Leave the selector unset when neither provides a match. Let visitors change it. The form looks up the suggestion locally using [Unicode CLDR 48.2](https://github.com/unicode-org/cldr-json/releases/tag/48.2.0) and [IANA tzdb 2026f](https://www.iana.org/time-zones). The data snapshot is in `frontend/src/data/budget-currencies.json`, with attribution in `frontend/public/licenses/budget-currencies.txt`.
- Omit the budget line in both the preview and WhatsApp message if the amount is blank. When the amount is present, pair it with the selected ISO currency and prompt for a currency when needed.

## Motion recipes

Keep normal reading comfortable. Pair opacity with short translation. When entering a viewport, cards rise 28px to rest over 700ms with a 15% intersection threshold and run once. Route changes rise 18px and fade in over 420ms using the shared easing. Departures rise 8px and fade out over 160ms. The hero lines rise from 105% behind a mask over 820ms, with the first delay at 80ms and an added 100ms per line. The intro label, description, and actions use 16px rises over 580ms with 80ms, 320ms, and 420ms delays, respectively.

### Hero project previews

Show two still, captioned project previews. KAVINHQ uses The Cake Studio as the business website example and Pennywise as the custom web app example. Use lightweight 880×660 versions of the portfolio images, with alt text, reserved image space, and a readable project name and category. Stack the two white cards on desktop with a 0.75rem gap, 18px corners, 92% width, and left and right alignment respectively. Crop the images to 2.35:1 on desktop and 1.7:1 on mobile, anchored at 50% horizontal and 37% vertical. Keep the example cards still and the primary contact action in the text block.

### Scroll, carousel, and disclosure

- Smooth wheel scrolling uses Lenis at duration 1.1. Let touch scroll natively. Apply 6.25rem scroll margin to anchors to clear the masthead. Give linked sections `tabindex="-1"` and move focus there with `preventScroll` before scrolling. Support both direct service URLs and same-page process links.
- Map scroll progress from the text crossing 86% of viewport height to its end crossing 45%. For word index `i` of `n`, start its blend at `i * 0.82 / n` and finish 0.18 later. Interpolate readable slate `#626e7a` toward navy or teal. Keep the text available as normal DOM text, and use the final color under reduced motion.
- Map each dotted path from 0% fill when its top reaches 94% of viewport height to 100% at 48%. Drive the fill scale and marker position from the same scroll value. Both retract while scrolling back. Let the footer path finish nearer the viewport bottom so it can complete before the page ends. Use a fully filled path with a resting endpoint under reduced motion.
- In the tools heading, use one 44px-high SVG with a baseline at 32px. Curve the path up to 7px over the title, then back to the baseline. Layer a single teal path over the same dotted geometry, filling its length from left to right with scroll progress. The line renders fully filled with reduced motion.
- Advance the tools track at 28 CSS pixels per second while it is in view. Duplicate the list with the same gap between both copies and hide the duplicate from assistive technology. Wrap the native scroll position at the start of the duplicate. Mouse hover pauses the loop. Focus, clicking, or touching stops autoplay until the page remounts. Keep the track focusable with a visible outline and support native arrow-key scrolling and swipes. With reduced motion, show the single manually scrollable list.
- The project carousel uses native swipes and CSS scroll snap, one slide per labeled control press, arrow-key navigation when the track has focus, and no autoplay. The active slide has full opacity. Adjacent slides rest at 74% opacity and 96.5% scale. Keep caption and control state tied to the centered slide. An endpoint control remains focusable, uses `aria-disabled`, and ignores activation beyond the end.
- The portfolio filter exposes the current choice with `aria-pressed`. With reduced motion, change the selected pill and project grid immediately. Use muted slate for project category and year on white cards.
- The FAQ animates its answer grid from `0fr` to `1fr` over 300ms using the shared easing. The collapsed answer is hidden from assistive technology. Controls remain usable with keyboard and touch.
- Preserve visible focus outlines, native cursors, a skip link, and meaningful accessible names. The operating system’s reduced-motion preference disables route translation, viewport rises, scroll-driven drawing, sticky storytelling columns, and animated button movement.

## Responsive checkpoints

| Width | Adaptation |
| --- | --- |
| Above 900px | Keep the featured-project and process grids sticky, with the reading content beside each pinned column. |
| At or below 900px | Stack the sticky stories and show the process cards in reading order. |
| At or below 860px | Replace the desktop navigation with a labeled menu button and a focus-trapped, Escape-dismissable navigation dialog. |
| At or below 760px | Center the hero and put the two equal-width project previews below its actions. Use `clamp(2.5rem, 9.2vw, 4rem)` for the headline, cap the preview row at 37rem, and stack each card’s category and title. |
| At or below 720px | Stack the intro, FAQ, and principle layouts. Use two columns for the service cards. |
| At or below 620px | Reduce carousel padding to 6%, stack the project details and trust row, and use two footer columns beneath the brand. |
| At or below 480px | Use one service column and simplify process icon sizing. Ensure buttons and fields remain comfortable to use at 320px width. |

## Reference implementation and verification

For the closest reproduction, reuse the styles and components below when moving to a compatible React project. In a different stack, use the tokens, layout and motion recipes above with equivalent semantic markup.

- **Shared CSS:** `frontend/src/styles/public.css`. **Home CSS:** `frontend/src/styles/homepage.css`.
- **Structure:** `frontend/src/App.jsx`, `frontend/src/pages/HomePage.jsx`, and `frontend/src/components/layout/`.
- **Hero previews and effects:** `frontend/src/components/home/Hero.jsx`, `frontend/public/project-media/*-hero.jpg`, `ToolsStrip.jsx`, `SelectedWork.jsx`, `Process.jsx`, `ServiceDiagram.jsx`, `Faq.jsx`, and `frontend/src/components/motion/RouteLine.jsx`.
- **Behavior:** `frontend/src/hooks/useLenis.js` and `frontend/src/context/ReducedMotionContext.jsx`. The public application styles are scoped separately from the admin interface.
- Check desktop at 1440×900, mobile at 390×844, and a narrow 320px viewport. Confirm the hero stays still and the dotted paths fill and retract. Check that the tools advance by themselves, stop on focus, and support manual scrolling. With reduced motion, the paths render filled and the tools wait for input. Tab through links, switch project slides via buttons and keyboard, open and close the FAQ, and follow a deep link to a service. Confirm the sticky regions release at the end of their sections and the page stays within the viewport.
- In this repository, `npm test -- --run` from `frontend` checks component behavior. Run `node scripts/verify-ui.mjs --public-only` from the repository root with the site and a suitable read-only fixture API available for browser verification.

## Maintenance in every project

Copy this file as `ui.md` and add the following to each project’s `AGENTS.md` or equivalent contributor instructions:

> Read `ui.md` before changing the UI. Update it in the same change whenever UI is added, changed, or removed. Keep tokens, components, motion, interaction states, accessibility, and breakpoints aligned with what ships. Remove retired patterns from the guide.

Keep each project’s copy current and self-contained so it can be used to reproduce that project’s interface later.
