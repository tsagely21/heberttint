# Hebert Tint: code map

Static three-page site, no build step. Hosted on GitHub Pages from `main`; `CNAME` = heberttint.com (DNS on Cloudflare).

- `style.css` / `site.js`: shared by all pages (nav glass, call dock, scroll reveals, footer year). Linked as `?v=N`: bump N in all three HTML files whenever either file changes, or browsers pair new pages with old cached styles.
- `gallery.html`: short "Our Work" hero → one `.job` section per job (newest first) → "Want yours done?" call button; photos tap to enlarge in a `<dialog>`. Photos live in `gallery/` as 1200px-wide JPGs; blur or crop out plates. Phones: lead photo full width, rest two across.
- `quote.html`: year/make/model + name/phone/email + optional notes form → "we will be in touch" message. Posts to the `tint-quote` Edge Function in the `heberttint` Supabase project (secret `RESEND_API_KEY`), which saves a backup row in `quote_requests` (private, `emailed=false` = email failed) and emails hebertblindtint@gmail.com via Resend from onboarding@resend.dev until heberttint.com is verified there; allowed origins are heberttint.com only. No `.dock` here so it never covers the form.
- `index.html`: home page. Sections: nav (brand + Gallery link + phone pill) → hero (script "Hebert", neon "TINT", call button) → "Why tint" 4 cards → contact strip (Call / Service area / Hours) → footer → `.dock` sticky call button on phones (≤640px).
- Fonts: Great Vibes (script), Tilt Neon (TINT), Inter (body), from Google Fonts.
- Mobile: `.script` size is `clamp(4rem,29vw,15rem)` so it fits 320px; `html`/`body` use `overflow-x:clip`. Re-check 320/360/390/430px for overflow after layout changes.
- iOS Safari tints its floating bottom toolbar from fixed elements at the bottom edge. Keep `html` background black and `.dock` hidden with `visibility` plus a black-fade background, or the toolbar area turns white.
- Business facts: phone (225) 387-4308, sales@hebertblindco.com, hours shown as "9 – 5". No street address (office closed). JSON-LD in `<head>` mirrors these.
- `favicon.svg`: black tile with an italic H.
