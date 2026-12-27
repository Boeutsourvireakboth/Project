# Refactoring review and plan

## Existing project

The project is a static site with a root redirect, eight content pages plus the home page, one shared stylesheet, one shared JavaScript file, and two local images. All pages load Tailwind from a CDN and reference the same JavaScript. There is no package manifest, build configuration, backend, API, or database.

## Findings

- The 25 KB shared script handled navigation, theme styling, two sliders, gallery, booking, chat, and scroll effects in one DOM-ready callback.
- Visitor chat text was interpolated into `innerHTML`, allowing markup injection.
- The booking form showed a confirmation but had no submission endpoint or persistence.
- Several behaviors ran as page-wide listeners even on pages without their corresponding UI.
- Local image assets total about 54 MB. They were left intact because their use and intended quality were not established; optimize them as a separate, visually verified asset pass.
- Existing edits in `index.html`, `html/home.html`, and `html/services.html` were present before this refactor and were retained; I removed a stray `<` from the services page that would otherwise render as text.

## Implementation

1. Keep the existing static HTML structure and visual direction.
2. Split browser behavior into focused ES modules under `js/modules/`, with `js/main.js` as the page entry point.
3. Retain `js/script.js` as a compatibility import for older page references.
4. Replace unsafe chat HTML insertion with DOM nodes and `textContent`; explain that the preview is not connected to staff.
5. Use native form validity, reject dates before today, and prevent short phone numbers.
6. Add page-specific description metadata, accessible booking controls, lazy image loading, and an email-draft fallback for the existing newsletter widget.
7. Add `README.md` with local run instructions, architecture, and deployment notes.

## Scope limits

Booking and chat cannot be made into real submissions without a trusted service endpoint. Newsletter requests open an email draft and are not recorded as subscriptions. The contact page had no contact form; it now has working phone and email links. The site has no API or database, so this refactor makes no schema or backend changes. Tailwind, icon, and font resources remain external CDN dependencies. The original page markup remains in place to avoid a broad redesign or loss of content.
