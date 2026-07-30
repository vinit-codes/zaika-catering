# ZAIQA Catering Service Landing Page

A polished, responsive landing page for ZAIQA Catering Service, built with Next.js 16 App Router and TypeScript.

## Requirements

- Node.js 20.9 or newer
- npm
- VS Code

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Production check

```bash
npm run lint
npm run build
npm start
```

## Main files

- `src/app/page.tsx` — all page sections and business content
- `src/app/globals.css` — complete responsive design system
- `src/components/InquiryForm.tsx` — enquiry form that opens WhatsApp
- `src/app/layout.tsx` — fonts and SEO metadata
- `next.config.ts` — remote image configuration

## Replace the launch placeholder images

The current build uses high-quality Unsplash photographs so the project works immediately. Before publishing, replace them with ZAIQA's own best images from real events.

Recommended image set:

1. One wide hero image showing the best wedding buffet or decorated counter
2. One wedding-service image
3. One party or private-event image
4. One corporate setup image
5. Two close-up food images
6. Four to six gallery images showing staff, counters, guests and dishes

Put final images inside `public/images/` and replace remote image URLs in `src/app/page.tsx` with paths such as `/images/hero.webp`.

Recommended sizes:

- Hero: 1920 × 1200, WebP, under 500 KB
- Section images: 1200 × 1000, WebP, under 300 KB
- Gallery: 1000 × 1000, WebP, under 250 KB

## Business details currently used

- Primary booking: +91 7003961367
- Alternate booking: +91 9748869823
- Email: zaiqa.catering4@gmail.com
- Location: Beniapukur, Kolkata 700014
- Instagram: `zaiqacateringservice`
- Facebook: `zaiqacateringservices`

Review these details with the owner before final deployment.

## Deploy on Vercel

1. Push the project to GitHub.
2. Import the repository in Vercel.
3. Keep the default Next.js settings.
4. Deploy.
5. Add the final custom domain in Vercel project settings.

## Important pre-launch checklist

- Replace stock images with real ZAIQA images
- Confirm address, phone numbers and email
- Add the final domain to metadata
- Add favicon and Open Graph image
- Test every call, WhatsApp and social link
- Test on iPhone and Android screen sizes
- Run `npm run lint` and `npm run build`
