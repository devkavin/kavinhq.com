# KAVINHQ UI

This is the portable specification for the KAVINHQ public website. Copy this file to the root of a new project to recreate its appearance and interactions. Use that project’s actual name, work, contact details, and claims. Match the visual tokens, component structure, layouts, and motion here.

## Foundations

Use a pale paper canvas, white surfaces, navy text, and petrol teal for active states and the tools path. Use deep navy for the process section and footer. Leave wide margins and let real project imagery carry the detail. Keep transitions short and use them to show a change in selection or context.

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

Load Plus Jakarta Sans at weights 400, 500, 600, and 700 and JetBrains Mono at 400, 500, and 600 with `font-display: swap`. Body copy uses 400 at `1rem/1.65`. Navigation is 600 at `.9rem/1.2`. Section headings are 600 at `clamp(2.25rem, 5vw, 4.25rem)/1.07` with `-.06em` tracking. The home headline is 600 at `clamp(2.8rem, 5.15vw, 5.15rem)/1.06` with `-.06em` tracking and `.075em` extra space between words. Inner-page headlines use `-.058em` tracking and `.06em` extra word spacing. Use sentence case. Labels and counts use mono 600 at `.85rem/1.45` with `.025em` tracking and deep slate on light surfaces. Use light blue-gray labels on navy.

Use a one-pixel border and the 18-pixel radius on standard cards. The project tray and process section use 24 pixels. Form fields, utility controls, and FAQ rows use 12–14 pixels. Space related elements by roughly 8–16 pixels, and use the section spacing token between major ideas. Reserve deep shadows for the floating header and a small lift on interactive surfaces.

## Shared components

| Component | Appearance and behavior |
| --- | --- |
| Floating masthead | Fixed across public pages, 12px from the top, 16px outer side margins, max width 80rem, height 65px and radius 22px. Use a nearly white translucent surface with 16px backdrop blur. Wordmark left, route links centered, primary CTA right. After 24px of scrolling, use 60px height, a stronger white surface and a subtle shadow. Mark the active route with teal type and a 4px dot. |
| Primary action | 48px minimum height, fully rounded navy fill, white 700 text, right-pointing arrow. “Discuss your project” in the hero and “Start a project” in the navigation lead to the project contact flow. Use blue-navy `#254057` and a light shadow on hover or focus. |
| Internal link | Teal text, arrow pointing right, underline that appears on hover or focus. Arrow shifts 3px horizontally in 220ms. |
| External and utility actions | Up-right arrow for external destinations and WhatsApp. Left/right controls move the project carousel. Up returns to the top. Plus/minus indicate disclosure. Icon-only controls have accessible names and a 44px target. |
| Tools path | One raised dotted track with hollow endpoints. A teal fill and a small leading point move with scrolling. Keep it beside the tools heading and hide the decoration from assistive technology. |
| Cards | White surface, one-pixel border. A related illustration or image supplies the detail. Interactive cards get a teal border and restrained shadow on hover and keyboard focus. |
| Footer | Full-width navy with a large wordmark and teal suffix, one concise brand line, an Explore column and a Get in touch column. Use a hairline above the bottom row and put copyright and Back to top on opposite sides. |

## Page structure

### Homepage

1. **Hero.** In a 1.5:1 desktop grid, start with a compact white location label with an 8px radius. Use mono text with “Web design & apps” in teal, a 5px teal dot, and “Colombo, Sri Lanka” in slate. State the business outcomes in a two-part headline, and put a direct contact action beside the portfolio link. Limit the description to 33.5rem and use `clamp(34rem, 44vw, 40rem)` as the section’s minimum height. Show a real business website and a real web app beside the copy. Leave 3.5rem below the hero on desktop and 3.15rem on mobile before the tools strip.
2. **Tools.** Place “Tools I work with” under the shallow raised center of one continuous dotted route. Below it, show 16 tools as a single, unboxed row of muted sans-serif text. Cap the carousel at 66rem, use a soft mask at both edges, and remove the mask in forced-colors mode. The track auto-scrolls with a seamless loop and has no visible navigation or playback controls.
3. **Introduction.** Set “Meet Kavin” as a bold sans-serif heading in the left column at `clamp(1.15rem, 2.1vw, 1.45rem)` with a short teal rule. Use large editorial copy and a quiet About link on the right. The copy uses `clamp(1.9rem, 4.25vw, 3.6rem)/1.16` and highlights the value statement in teal.
4. **Selected work.** Use a 28px white inset panel. Put the portfolio link and a compact Previous, position, Next control capsule beside the heading on desktop and below it on phones. Set the scroll track on a cool gray surface (`#eef1f4`). Center one sharp 16:9 screenshot with 11% side padding and muted neighbors at the edges. Reserve the screenshot frames immediately and mount the lazy image previews once the track is within 180px of the viewport. Place the active project caption under the track. A single project uses the same frame and caption without carousel controls. Show a quiet loading message and keep the portfolio link available in every state.
5. **Featured project.** Use a 1.05:1 grid with the case-study image, title, and link on the left and three spaced feature cards on the right. The left column sticks at 6.5rem. The cards rise in individually as they enter view. KAVINHQ features Syllo when it appears in the project list.
6. **Services.** Use a six-track grid with two half-width cards in the first row and two rows of three one-third-width cards. Each has a title, internal arrow, interactive diagram, and one short description. Use an SVG viewBox of `0 0 236 95`, a 1.5px stroke, slate connectors, and teal accents. Keep the card and illustration frames fixed while individual parts respond. Link each card to its anchored detail on the Services page, which reuses the diagram.
7. **How I work.** Use a 24px navy panel with a soft blue-navy gradient at the upper left. Put the title and introduction above a narrow stage index beside four stacked cards. The index sticks 7rem from the viewport top. Each card has a title, description, and concrete outcome. Cards start at 13.5rem tall, with a 1rem gap. Switch the active stage when its top reaches 34% of the viewport, capped at 300px. Mark the matching link with `aria-current="step"` and give the card a mint border and wash. Sweep a straight mint beam across the card’s top edge once as it becomes active. Under reduced motion, use the static highlight.
8. **How I think.** Set the principles in three oversized rows beside brief supporting remarks. Use `clamp(2.15rem, 6.1vw, 5.5rem)` and a quiet hairline above each row. KAVINHQ uses “Make it clear.”, “Build for speed.”, and “Keep it yours.” with teal on the last title. Follow with a three-item trust row using supported promises.
9. **FAQ and contact.** On desktop, put the heading and question link at left and an accordion at right. The first answer is initially open. Opening a different question closes the preceding one. Use an actual button with `aria-expanded` and `aria-controls`. Put the plus or minus in a 32px circle with an outline at rest and a navy fill when open. Follow with an inset contact strip, the main CTA, and the shared footer.

### Interior public pages

Keep the masthead, maximum width, type, buttons, navigation states, and footer. Use a left-aligned hero with a small label, sentence-case headline, and optional short description. Use top padding of `clamp(8rem, 15vw, 11.5rem)` to clear the header. Portfolio uses a softly tinted segmented filter with a white selection and a two-column project grid. Case studies use real project imagery, light metadata and tech chips, and related-work cards. Services reuse the diagram language. About uses roomy text and grounded principles. Contact uses white fields, teal focus rings, and a preview that resembles the actual destination where the message opens.

### Contact form

- Present project type as a labeled group of single-choice tiles. Keep the native radio semantics, teal selected state, visible keyboard focus, and a “Not sure yet” option. Use three columns on desktop and two at 480px and below.
- Put an optional text input for the budget amount beside a compact currency selector in one outlined field. Preserve the visitor’s typed separators and decimal notation. Show the ISO code in the compact control and the currency name alongside each code in the native menu.
- Suggest a currency from the device time zone first and the browser’s explicit locale region second. Leave the selector unset when neither provides a match. Let visitors change it. The form looks up the suggestion locally using [Unicode CLDR 48.2](https://github.com/unicode-org/cldr-json/releases/tag/48.2.0) and [IANA tzdb 2026f](https://www.iana.org/time-zones). The data snapshot is in `frontend/src/data/budget-currencies.json`, with attribution in `frontend/public/licenses/budget-currencies.txt`.
- Omit the budget line in both the preview and WhatsApp message if the amount is blank. When the amount is present, pair it with the selected ISO currency and prompt for a currency when needed.

## Motion recipes

Show the first page and hero content immediately after rendering. For components that use a viewport reveal, rise 28px to rest over 700ms with a 15% intersection threshold and run once. Subsequent route changes rise 18px and fade in over 420ms using the shared easing. Departures rise 8px and fade out over 160ms.

### Hero project previews

Show two still, captioned project previews. KAVINHQ uses The Cake Studio as the business website example and Pennywise as the custom web app example. Serve AVIF with WebP fallback at 240px, 360px, 440px, 528px, 672px, and 880px. Set `sizes` to the preview column width at each breakpoint and retain the high fetch priority on the first hero preview. Reserve image space, include alt text, and show readable names and categories. Stack the two white cards on desktop with a 0.75rem gap, 18px corners, 92% width, and left and right alignment respectively. Crop the images to 2.35:1 on desktop and 1.7:1 on mobile, anchored at 50% horizontal and 37% vertical.

### Project media

Use responsive 360px, 576px, 768px, 960px, 1152px, and 1440px covers and 720px and 1440px detail screenshots. Provide WebP for each size and an AVIF source for the three covers and The Cake Studio detail image. The browser picks the format and size using `picture`, `srcset`, and a `sizes` value for the displayed slot. Use high fetch priority for the case-study cover and lazy-load the gallery and below-fold previews. Give every project image alt text and keep its frame reserved.

Generate variants from the original screenshots in `frontend/public/project-media/`. Preserve the existing PNG URLs for project data and sharing. Use the compressed version that preserves small text and fine UI details. For flat screenshots whose lossless WebP is smaller, use lossless WebP. Keep the site-wide social preview as JPEG and the favicon as SVG. Third-party image URLs pass through unchanged.

### Scroll, carousel, and disclosure

- Use native wheel and touch scrolling. Smooth explicit section jumps and Back to top, with instant scrolling under reduced motion. Apply 6.25rem scroll margin to anchors and focus their targets with `preventScroll` before scrolling. Support direct service URLs and same-page process links, including when a route loads asynchronously.
- In the tools heading, use a 44px-high SVG with a baseline at 32px and rise to 7px over the title. Layer a 1.9px teal gradient fill and a 5px leading point over the dotted geometry. Use a CSS view timeline inset 48% at the top and 6% at the bottom, mapping the fill to the heading’s top crossing 94% to 48% of viewport height. Retract it on reverse scroll. Render a solid filled path under reduced motion and in browsers without scroll-driven animation.
- Advance the tools track at 28 CSS pixels per second while it is in view. Duplicate the list with the same gap between both copies and hide the duplicate from assistive technology. Use a CSS translation across one copy for autoplay. Read the track and heading sizes from ResizeObserver. Mouse hover pauses the loop. Focus, pointer input, or manual scrolling hands off the current position to native scrolling until the page remounts. Keep the track focusable with a visible outline and support native arrow-key scrolling and swipes. With reduced motion, show the single manually scrollable list.
- The project carousel uses native swipes and CSS center snapping, and advances only on input. Use the arrow keys for one slide and Home or End for the first or last slide when the track has focus. The active slide has full opacity and a thin teal edge that fades over 550ms on selection. Adjacent slides rest at 62% opacity and 97% scale. Keep the caption and controls tied to the centered slide. Endpoint controls remain focusable and use `aria-disabled`. Remove the edge animation and scale changes under reduced motion.
- The portfolio filter exposes the current choice with `aria-pressed`. Glide the white indicator to its selected segment over 220ms. With reduced motion, update the selected segment and project grid immediately. Use muted slate for project category and year on white cards.
- Service illustrations react to hover on hover-capable pointers, keyboard focus, and touch press. Use 320ms transitions on small SVG groups, up to 8 SVG units of travel, and 65ms stagger steps. Selected pieces lift, slide, or scale as their strokes turn teal. Keep the connectors fixed. Under reduced motion, use immediate accent colors with stationary artwork. The highlights adapt [Nexus UI’s Workflow Network](https://www.nexus-ui.com/components/workflow-network).
- The FAQ animates its answer grid from `0fr` to `1fr` over 300ms. Use two centered strokes in a single 16px SVG. Keep the glyph centered and rotate its vertical stroke 90 degrees into the horizontal stroke over 240ms with `--ease-out`. Behind it, morph one 32px surface as it changes from a light outline to a navy fill. Transition a registered CSS number from 0 to 1 over 360ms with `cubic-bezier(.35, .05, .25, 1)`. Use `4 × progress × (1 − progress)` to drive the stretch. At peak, the surface widens 28%, compresses 20%, shifts left 2px, and uses asymmetric corner radii. Both endpoints are round. Reverse the motion when the answer closes. Under reduced motion, switch the shape, color, and glyph instantly. The glyph motion adapts [Nexus UI’s Animated Accordion](https://www.nexus-ui.com/components/animated-accordion).
- Use the same masked mint perimeter beam on “Discuss your project” in the hero, “Start a project” in the masthead, and “Start a project” in the closing contact strip. Show a faint arc at rest and make one 1.25s pass on mouse hover or visible keyboard focus. Keep the mint arrow circle on the closing action and preserve the native focus outline. Under reduced motion, show the static arc. The perimeter treatment adapts [Libraries.dev Border Beam](https://libraries.dev/beam).
- Preserve visible focus outlines, native cursors, a skip link, and meaningful accessible names. The operating system’s reduced-motion preference disables route translation, viewport rises, scroll-driven drawing, sticky storytelling columns, and animated button movement.

## Responsive checkpoints

| Width | Adaptation |
| --- | --- |
| Above 900px | Keep the featured-project and process grids sticky, with the reading content beside each pinned column. |
| At or below 900px | Stack the sticky stories and show the process cards in reading order. |
| At or below 860px | Replace the desktop navigation with a labeled menu button and a focus-trapped, Escape-dismissable navigation dialog. |
| At or below 760px | Center the hero and put the two equal-width project previews below its actions. Use `clamp(2.5rem, 9.2vw, 4rem)` for the headline, cap the preview row at 37rem, and stack each card’s category and title. |
| At or below 720px | Stack the intro, FAQ, and principle layouts. Use two columns for the service cards. |
| At or below 620px | Reduce project carousel side padding to 6%, place its controls below the heading, stack the trust row, and use two footer columns beneath the brand. |
| At or below 480px | Use one service column and simplify process icon sizing. Ensure buttons and fields remain comfortable to use at 320px width. |

## Reference implementation and verification

For the closest reproduction, reuse the styles and components below when moving to a compatible React project. In a different stack, use the tokens, layout and motion recipes above with equivalent semantic markup.

- **Shared CSS:** `frontend/src/styles/public.css`. **Home CSS:** `frontend/src/styles/homepage.css`.
- **Structure:** `frontend/src/App.jsx`, `frontend/src/pages/HomePage.jsx`, and `frontend/src/components/layout/`.
- **Hero previews and effects** are in `frontend/src/components/home/` and `frontend/public/project-media/`. Use `frontend/src/components/media/ProjectPreview.jsx` for bundled covers and details. Preserve the labeled fallback for a failed image and retry when its source changes. Nginx serves AVIF and WebP with the same 30-day caching as the other static media.
- **Navigation and motion** use `frontend/src/hooks/usePageScroll.js` and `frontend/src/context/ReducedMotionContext.jsx`. Keep the home route in the first bundle and load the other pages on demand. Scope public styles separately from admin styles and load the admin display font on the admin route.
- Check desktop at 1440×900, mobile at 390×844, and a narrow 320px viewport. Confirm the hero appears immediately and the tools path fills and retracts. Check autoplay and manual tools scrolling, the CTA sweeps on focus, and the earlier process-stage activation. Tab through links, switch carousel slides, change FAQ selections, and follow a service deep link. With reduced motion, confirm the effects use their static states. Check that the sticky regions release and the page stays within the viewport.
- In this repository, `npm test -- --run` from `frontend` checks component behavior. Run `node scripts/verify-ui.mjs --public-only` from the repository root with the site and a suitable read-only fixture API available for browser verification.

## Maintenance in every project

Copy this file as `ui.md` and add the following to each project’s `AGENTS.md` or equivalent contributor instructions:

> Read `ui.md` before changing the UI. Update it in the same change whenever UI is added, changed, or removed. Keep tokens, components, motion, interaction states, accessibility, and breakpoints aligned with what ships. Remove retired patterns from the guide.

Keep each project’s copy current and self-contained so it can be used to reproduce that project’s interface later.
