# Copy-Paste Prompt for Antigravity

Paste the prompt below into Antigravity after extracting this ZIP folder:

---

This folder is a complete Next.js 15 (App Router + TypeScript + Tailwind CSS + Framer Motion + Lucide Icons) frontend starter for **Canvas Bag** — a global B2B bulk custom-branded merchandise website.

All visual assets are already generated inside `public/images/` and wired into `src/data/products.ts`.

### Your task:
1. Run `npm install` and verify the project builds cleanly (`npm run build`) with zero TypeScript or ESLint errors.
2. Keep the exact visual design system from `DESIGN_SYSTEM.md`:
   - Rounded sky-blue & cloud hero container (`#0A6BB8` / `#1487D8`)
   - Electric lime pill CTAs (`#D8FF5E`)
   - Crisp white surfaces, obsidian black accents (`#0F1114`), and rounded bento grids
   - Keep the 3D curved hero showcase arc carousel smooth and responsive across mobile, tablet, and desktop.
3. Expand and polish the frontend experience with:
   - Individual dynamic product detail pages (`/products/[slug]`) using the exact data and pricing tiers from `src/data/products.ts`
   - A live **Logo Preview Mockup Switcher** inside the product modal or detail page where buyers can upload a PNG/SVG logo and drag/preview it on the blank product photo
   - Smooth scroll-triggered reveal animations using `framer-motion`
   - Mobile hamburger drawer & sticky mini-header behavior when scrolling past the hero
   - Clean form validation on the Bulk RFQ form (ready to plug into an email or backend endpoint later)
4. **Important copy rule**: Keep all copy global and B2B-focused. Do **not** mention any specific country of origin or say "export from..." anywhere on the website. Highlight custom branding, MOQ/Max bulk quantities, and competitive tiered pricing.

Once polished, run `npm run dev` and confirm every page, image, filter pill, bulk estimator slider, and quote form works seamlessly.
