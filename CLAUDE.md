# Hebert Tint: code map

Static landing page, no build step. Hosted on GitHub Pages from `main`; `CNAME` = heberttint.com (DNS on Cloudflare).

- `index.html`: everything (inline CSS + small JS). Sections: nav (brand + phone pill) → hero (script "Hebert", neon "TINT", call button) → "Why tint" 4 cards → contact strip (Call / Service area / Hours) → footer → `.dock` sticky call button on phones (≤640px).
- Fonts: Great Vibes (script), Tilt Neon (TINT), Inter (body), from Google Fonts.
- Mobile: `.script` size is `clamp(4rem,29vw,15rem)` so it fits 320px; `html`/`body` use `overflow-x:clip`. Re-check 320/360/390/430px for overflow after layout changes.
- Business facts: phone (225) 387-4308, sales@hebertblindco.com, hours shown as "9 – 5". No street address (office closed). JSON-LD in `<head>` mirrors these.
- `favicon.svg`: black tile with an italic H.
