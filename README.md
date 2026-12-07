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
- `/faq`: Frequently asked questions.
- `/admin`: Separate admin sign-in and content manager.

Old `.html` URLs redirect to their React routes. In-app navigation supports browser history.

## Source files

- `index.html`: Minimal Vite document that mounts the React app. Page content lives in JSX.
- `src/main.jsx`: React entry point for all routes.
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

Update `public/assets/` for React public media. The CSS hero background uses `/assets/hero-reference.jpg`; an uploaded Supabase hero overrides it.

## Google reviews

The public listing for **Inspire Educational Institutions (Tuition Centre)** was checked on **6 December 2026**: **4.9/5 from 123 reviews**. Five individual reviews were returned, including a four-star review.

Cards show unchanged short excerpts, original reviewer display names, actual ratings, dates, and individual source links. This is a dated snapshot, not an automatically updating Google API connection. Refresh `src/data/reviews.json` from the original listing when needed.

Cards advance horizontally every five seconds while visible. Hover/focus pauses them; manual controls and touch stop autoplay. Reduced-motion preferences are respected.

## Enquiry form and leads

The contact form and enquiry popup save submissions to the private Supabase `site_leads` table. The admin can review them on `/admin`, mark them as contacted or closed, and delete them. Visitors may submit leads but cannot read them. A WhatsApp link remains available, and the form only says a lead was saved after the database confirms it. If saving fails, the visitor can continue in WhatsApp and must press **Send** there.

The enquiry popup appears after 4.8 seconds unless this browser has recorded a successful backend save. It avoids interrupting another dialog or someone completing a form.

Run the latest `supabase-setup.sql` in the project SQL Editor to create the `site_leads` table and its row level security policies. The optional `VITE_LEAD_ENDPOINT` is used only when Supabase is not configured.

## Supabase content manager

The project URL and publishable key are configured in the gitignored `.env.local`. This is a Vite React app, so browser configuration uses `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY`. Set the same values in your deployment provider and rebuild there. `@supabase/supabase-js` and `@supabase/ssr` are installed; this client-rendered app uses `supabase-js` directly. The `@supabase/supabase-client-nextjs` shadcn block is for Next.js and does not fit this app.

To activate the admin account:

1. In the Supabase project, create an email/password user in **Authentication → Users** for `inspire@admin.com`. Set the password privately there; this repository does not store it.
2. Run [`supabase-setup.sql`](supabase-setup.sql) in the project SQL Editor. It grants that Auth user admin rights, creates `site_content` and `site_leads`, enables row level security, and creates the `site-media` storage bucket. Rerun the file after updates; it is safe to repeat. If the SQL is run before the user exists, run it again after creating the user.
3. Open `/admin` and sign in. The admin can review leads, add, edit, publish, unpublish, and delete hero photos, achievements, owner-approved feedback, and FAQ answers. Only published content appears publicly. The admin route loads on demand.

The whole site, including the admin page, has Auto, Light, and Dark appearances. Use the header controls on any page or the admin Appearance control. Auto follows the device's color scheme as it changes; manual choices are saved in that browser. Dark mode uses charcoal and black surfaces with Inspire's orange accent.

The publishable key is safe for browser use; a service-role key must never be added to frontend files. Admin writes are enforced by database and storage policies, not by the React interface.

Owner-entered feedback is labeled **Shared by Inspire**, without invented Google provenance or star ratings. Sourced Google reviews are maintained in `src/data/reviews.json`.

## Reference content

The supplied [reference website](https://inspire-tuition.vercel.app/about) provides the About, Classes, Study Materials, Results, Reviews, Gallery, and Contact structures. Its eight PDFs remain labeled sample resources, and its fictional result scores remain visibly labeled. Example schedules and class/board availability are distinguished from confirmed information. No teacher qualifications or actual student marks were invented.

Gallery photos retain their original source links in the viewer. The stock learning-space photo is credited to Katerina Holmes. Original posters/videos are preserved. Board credits are in `public/assets/boards/SOURCES.txt`; font licenses are in `public/fonts/`.

## Deployment and verification

Deploy **`dist/`** after `npm run build`, not the raw source. `vercel.json` configures the build and application route fallback. `public/_redirects` supports Netlify. Other hosts should serve `index.html` for application routes and serve assets, fonts, and materials as static files.

Browser checks cover desktop/mobile routes, navigation/history, legacy links, class filtering, material filtering/preview/download, review attribution and scrolling, reduced motion, gallery controls, and WhatsApp handoff. Live Supabase writes and live lead delivery require backend setup and are not verified by these local checks.

Startup regression checks verify every route uses the single JSX entry point. Development responses disable caching, and a failed module load or React render shows a recovery message instead of an empty white page.
