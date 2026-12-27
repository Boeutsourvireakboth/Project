# Somadevi Angkor Resort & Spa

A static, multi-page website for the Somadevi Angkor Resort & Spa. It includes spa information, packages, a gallery, testimonials, and a booking inquiry form.

## Technology

- Semantic HTML pages
- CSS in `css/style.css`
- Browser ES modules in `js/` (no build step)
- Tailwind utility classes loaded from the Tailwind CDN
- Font Awesome and Google Fonts loaded from their CDNs

There is currently no server, API, database, authentication, or package manager configuration in this project.

## Project structure

```text
.
├── index.html                 # Redirect to the home page
├── html/                      # The site's pages
├── css/style.css              # Shared custom styles and theme rules
├── js/main.js                 # Browser module entry point
├── js/modules/                # Navigation, theme, sliders, gallery, booking, chat, newsletter, effects
├── js/script.js               # Compatibility import for older references
├── img/                       # Existing local images
└── docs/refactoring-plan.md   # Review findings and implementation scope
```

## Run locally

Open `index.html` in a modern browser, or serve the project directory with any static file server. For example, with Python installed:

```sh
python -m http.server 8000
```

Then visit `http://localhost:8000/`. Use a local server for reliable ES module loading; browsers can restrict module imports from `file://` URLs.

## Configuration and data

No environment variables or database setup are needed. The selected light or dark theme is saved in browser local storage when available.

The booking form performs browser-side validation and displays a local confirmation dialog. It does not submit or save an inquiry because this repository has no backend or configured booking service. The chat is a front-end preview and does not deliver messages to staff. Newsletter requests open a draft in the visitor's email app; the site does not store addresses or subscribe anyone automatically. The contact page contains the existing address, phone, email, map, and social links; this project does not currently include a contact form. Connect these features to a trusted server endpoint before using them to accept real bookings, messages, or subscriptions.

## Pages

- `html/home.html` — home and hero slideshow
- `html/about.html` — about the spa
- `html/services.html` — treatments
- `html/packages.html` — packages
- `html/menu.html` — spa menu
- `html/gallery.html` — image gallery and lightbox
- `html/testimonials.html` — testimonial slider
- `html/contact.html` — contact details
- `html/booking.html` — booking inquiry form

## Deployment

This is a static site and can be deployed to GitHub Pages or Vercel without a build command. Set the publish/output directory to the repository root so `index.html`, `html/`, `css/`, and `js/` stay at their current relative paths. External CDN resources need an internet connection. Configure a backend separately before treating booking or chat UI as a live service.
