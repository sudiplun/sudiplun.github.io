# Sudip Lun — Personal Portfolio

Minimalist, terminal-inspired personal developer & DevOps portfolio built with [Astro](https://astro.build), styled with [Tailwind CSS](https://tailwindcss.com), and designed via [Google Stitch](https://stitch.withgoogle.com).

Deployed globally on **Cloudflare Pages** & **GitHub Pages**.

---

## ⚡ Tech Stack

- **Framework:** [Astro v5](https://astro.build) (Zero JS static output)
- **Styling:** Tailwind CSS (Custom Material Design 3 token palette & typography)
- **Content:** Data-driven via JSON (`src/data/portfolio.json`)
- **Hosting / CDN:** Cloudflare Pages (via `wrangler.jsonc`) & GitHub Pages
- **Typography:** *Red Hat Text*, *Instrument Sans*, *Source Code Pro*, Material Symbols

---

## 📁 Project Structure

```text
.
├── astro.config.mjs          # Astro configuration
├── tailwind.config.mjs       # Custom design system colors, typography & spacing
├── wrangler.jsonc            # Cloudflare Pages deployment configuration
├── public/                   # Static public assets (favicon, robots.txt, etc.)
└── src/
    ├── components/
    │   ├── Header.astro       # Terminal prompt branding & sticky navigation
    │   ├── Hero.astro         # Bio, CTA buttons, and env.conf spec card
    │   ├── AboutAndStory.astro# Bento grid stats and expandable changelog
    │   ├── SkillIssues.astro  # Interactive tool tier list (S/A/B/F)
    │   ├── Contact.astro      # Email copy widget and interactive social cards
    │   └── Footer.astro       # Copyright and back-to-top link
    ├── data/
    │   └── portfolio.json     # All website content (easily editable)
    ├── layouts/
    │   └── Layout.astro       # Base HTML document, SEO meta tags & fonts
    └── pages/
        └── index.astro        # Fullscreen viewport sections
```

---

## ✏️ Editing Content

All display content is separated from the code. To update your info, simply edit:
👉 **`src/data/portfolio.json`**

You can update:
- Personal details, headline, and email
- Hardware & software specs in `environment`
- Bento stats (Origin, Languages, Programming, Hobbies)
- Career timeline / changelog in `story`
- Tooling tier list ratings in `skillTiers`
- Social media profiles & links

---

## 🚀 Development & Deployment

### Local Development
```bash
# Install dependencies
npm install

# Start local dev server
npm run dev
```

### Production Build
```bash
# Build static site to ./dist
npm run build

# Preview build locally
npm run preview
```

### Deploy to Cloudflare
```bash
npx wrangler pages deploy dist
```
