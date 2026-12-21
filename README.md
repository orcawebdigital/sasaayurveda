# SASA Ayurveda website (Node.js + Express)

## Run locally
    npm install
    WHATSAPP_NUMBER=91XXXXXXXXXX npm start     # http://localhost:3000

## Hostinger (Node.js app)
1. hPanel > Websites > Add website > Node.js Apps, upload this folder (zip) or connect GitHub.
2. Startup file: `server.js`, Node 18+, run NPM install.
3. Add environment variables from `.env.example` (WHATSAPP_NUMBER is most important, country code, no +).
4. Start / restart the app.

## Edit content
All text, FAQ, blogs, ingredients, testimonials and policies are in `lib/site.js`.
Replace the sample testimonials and certificate cards with genuine client material.
Leads: every button and form opens WhatsApp with a ready message (no database needed).

## Hero
The home hero (giant AYURVEDA headline, product cutout `public/img/hero-botanical.webp`) is `hero()` in `lib/site.js`; styles are the `v4` block at the end of `public/css/style.css`. Fonts (Inter, Inter Tight) are bundled in `public/fonts`.
`npm run build:static` writes a static copy to `dist/` (used for previews).
