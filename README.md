# Inspire Educational Institutions — React website

The original homepage is now React, with its navy/orange design and one responsive navbar shared across every page. The seven supplied reference pages inform the page content and features.

## Run

```sh
npm install
npm run dev
```

Open **http://127.0.0.1:5500** and keep the terminal running. Start the React site with **`npm run dev`**, rather than Live Server or a Python static server, because Vite must compile the JSX and resolve package imports.

This workspace defaults new VS Code terminals to Command Prompt on Windows, so `npm run dev` works without PowerShell execution-policy changes. Open a new terminal after applying the workspace settings. Port 5500 is fixed: if another server is using it, stop that server and run `npm run dev` again.

```sh
npm run build       # Production files in dist/
npm run preview     # Preview the production build
npm test            # Browser tests; installed Chrome required
```

## Pages

- `/`: Original homepage presentation with shared React sections.
- `/about`: Teaching approach, reasons to choose Inspire, learning process, FAQs.
- `/classes`: Class/subject filters, Intermediate streams, board emblems, example schedules, fee enquiries.
- `/study-materials`: Eight local sample PDFs, search, class/subject/type filters, preview and download.
- `/results`: Published Supabase achievements when configured, plus clearly marked fictional progress examples.
- `/reviews`: Five original Google review excerpts, real ratings, dates, source links, and a horizontal carousel.
- `/gallery`: Reference photos, category filters, keyboard-accessible viewer, nine original posters and nine videos.
- `/contact`: Enquiry form, phone/WhatsApp contact, address, exact Google Maps business pin.

Old `.html` URLs redirect to their React routes. `/faq` and `/faq.html` redirect to `/about#faq`. In-app navigation supports browser history.

## Source files

- `src/main.jsx`: React entry point, loaded directly by every HTML page. `app.js` is only a legacy compatibility stub and is no longer requested by the site.
- `src/App.jsx`: Routes, metadata, enquiry state, and shared layout.
- `src/components/`: Navbar/footer, dialog/form, reviews, and admin UI.
- `src/pages/`: React pages.
- `src/data/reference.json`: Content recovered from the supplied reference website.
- `src/data/reviews.json`: Attributed Google review snapshot.
- `style.css`: Existing homepage styling.
- `src/react.css`: React layouts, responsive styles, and local font declarations.
- `public/assets/`: Public photographs, posters, videos, and board credits.
- `public/materials/`: Downloadable sample PDFs.
- `public/fonts/`: Locally hosted DM Sans and Outfit with licenses.

The original root `assets/` files are retained. Update `public/assets/` for React public media. The original CSS hero background still uses root `assets/hero-reference.jpg` through Vite; an uploaded Supabase hero overrides it.

## Google reviews

The public listing for **Inspire Educational Institutions (Tuition Centre)** was checked on **6 December 2026**: **4.9/5 from 123 reviews**. Five individual reviews were returned, including a four-star review.

Cards show unchanged short excerpts, original reviewer display names, actual ratings, dates, and individual source links. This is a dated snapshot, not an automatically updating Google API connection. Refresh `src/data/reviews.json` from the original listing when needed.

Cards advance horizontally every five seconds while visible. Hover/focus pauses them; manual controls and touch stop autoplay. Reduced-motion preferences are respected.

## Enquiry form

The default form prepares a WhatsApp message to **+91 99123 42261**. The visitor must press **Send** in WhatsApp. A visible handoff link remains if the popup is blocked. The UI does not claim a lead was saved without backend confirmation.

The enquiry popup appears after 4.8 seconds unless this browser has recorded a successful backend save. It avoids interrupting another dialog or someone completing a form.

For durable storage, set `VITE_LEAD_ENDPOINT` in `.env.local` to your same-origin POST endpoint. Validate inputs server-side and return `{ "status": "success" }` only after saving. The client times out after 15 seconds and offers WhatsApp as a fallback. No production endpoint is configured in this checkout.

## Supabase content manager

The existing `supabase-setup.sql` remains compatible. Set up owner authentication, row-level security, and the `site-media` bucket using that file.

Configure `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY` in `.env.local`, or edit `public/supabase-config.js`. Use only the browser-safe publishable/anon key; never expose a service-role key. The root `supabase-config.js` is retained as a legacy copy; React reads the public copy.

Open **Admin panel** at the foot of any page to sign in, upload a hero photo, publish an achievement, or add owner-approved feedback. Existing browser-local project settings are supported. Admin code loads only when opened. Supabase policies enforce write access.

Owner-entered feedback is labeled **Shared by Inspire**, without invented Google provenance or star ratings. Sourced Google reviews are maintained in `src/data/reviews.json`.

## Reference content

The supplied [reference website](https://inspire-tuition.vercel.app/about) provides the About, Classes, Study Materials, Results, Reviews, Gallery, and Contact structures. Its eight PDFs remain labeled sample resources, and its fictional result scores remain visibly labeled. Example schedules and class/board availability are distinguished from confirmed information. No teacher qualifications or actual student marks were invented.

Gallery photos retain their original source links in the viewer. The stock learning-space photo is credited to Katerina Holmes. Original posters/videos are preserved. Board credits are in `public/assets/boards/SOURCES.txt`; font licenses are in `public/fonts/`.

## Deployment and verification

Deploy **`dist/`** after `npm run build`, not the raw source. `vercel.json` configures the build and application route fallback. `public/_redirects` supports Netlify. Other hosts should serve `index.html` for application routes and serve assets, fonts, and materials as static files.

Browser checks cover eight desktop/mobile routes, navigation/history, legacy links, class filtering, material filtering/preview/download, review attribution and scrolling, reduced motion, gallery controls, and WhatsApp handoff. Live Supabase writes and live lead delivery require a configured backend and are not verified by these local checks.

Startup regression checks also simulate the old `app.js` that crashes on missing DOM elements: no page requests that script anymore. Development responses disable caching, and a failed module load or React render shows a recovery message instead of an empty white page.
