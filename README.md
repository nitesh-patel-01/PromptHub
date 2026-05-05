# ⚡ PromptHub

> The world's largest curated AI prompt library. Free, viral, and SEO-ready.

![PromptHub](https://img.shields.io/badge/Prompts-10%2C000%2B-7c5cfc?style=flat-square)
![License](https://img.shields.io/badge/License-MIT-06d6a0?style=flat-square)
![Deploy](https://img.shields.io/badge/Deploy-Vercel-black?style=flat-square)

## 🚀 Live Demo

Deploy your own at: `https://vercel.com/new`

---

## 📁 Project Structure

```
prompthub/
├── index.html              # Landing page (hero, categories, featured prompts, FAQ)
├── robots.txt              # SEO crawl rules
├── sitemap.xml             # XML sitemap for Google indexing
├── vercel.json             # Vercel deployment config (headers, rewrites, caching)
├── css/
│   └── style.css           # All styles (3D design system, responsive)
├── js/
│   ├── main.js             # Nav, copy, FAQ, animations, filters
│   └── prompts-data.js     # Prompt database + render functions
├── prompts/
│   └── index.html          # Full prompt library with search + filter
├── blog/
│   └── index.html          # Blog index with featured post + article grid
├── about/
│   └── index.html          # About page with team + E-E-A-T signals
├── contact/
│   └── index.html          # Contact + prompt submission form
└── sitemap/
    └── index.html          # HTML sitemap for users
```

---

## 🌐 Deploy to Vercel (Recommended)

### Option 1: GitHub + Vercel (Automatic CI/CD)

1. **Push to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit – PromptHub"
   git remote add origin https://github.com/YOUR_USERNAME/prompthub.git
   git push -u origin main
   ```

2. **Connect to Vercel**
   - Go to [vercel.com](https://vercel.com) → **New Project**
   - Import your GitHub repo
   - Framework: **Other** (static HTML)
   - Root directory: `/` (default)
   - Click **Deploy** ✅

3. **Every push to `main` auto-deploys** — zero config needed.

### Option 2: Vercel CLI

```bash
npm i -g vercel
cd prompthub
vercel --prod
```

---

## 🔧 Customization

### Add More Prompts
Edit `js/prompts-data.js` — add objects to the `PROMPTS` array:
```js
{
  id: 22,
  category: 'business',   // business | coding | creative | marketing | image | productivity | education | seo
  title: 'Your Prompt Title',
  model: 'ChatGPT',        // ChatGPT | Claude | Gemini | Midjourney | DALL-E 3
  tag: 'Business',
  text: 'Your full prompt text here...',
  copies: 5000             // Copy count displayed
}
```

### Change Domain
Replace all instances of `https://prompthub.ai` in:
- `index.html` (canonical + OG tags + Schema)
- `prompts/index.html`
- `blog/index.html`
- `about/index.html`
- `contact/index.html`
- `sitemap.xml`
- `robots.txt`

### Update Colors
Edit CSS variables in `css/style.css`:
```css
:root {
  --accent: #7c5cfc;      /* Primary purple */
  --accent3: #06d6a0;     /* Teal accent */
  --bg: #05050f;          /* Dark background */
}
```

---

## 📈 SEO Features Built-In

| Feature | Implementation |
|---------|---------------|
| **Technical SEO** | Canonical tags, robots.txt, XML sitemap, meta descriptions |
| **E-E-A-T** | Team bios, methodology, expert credentials on About page |
| **Schema Markup** | WebSite, FAQPage, Blog, CollectionPage, Organization schemas |
| **AEO** | FAQ schema for featured snippets, direct-answer formatting |
| **GEO** | Content structured for AI citation (Perplexity, SearchGPT, SGE) |
| **Core Web Vitals** | No render-blocking JS, Google Fonts preconnect, CSS-only animations |
| **Security Headers** | X-Content-Type, X-Frame-Options, XSS protection via vercel.json |
| **Caching** | Static assets cached 1 year via Cache-Control headers |
| **Mobile** | Fully responsive, mobile-first, touch-friendly |
| **Performance** | No heavy frameworks, vanilla JS, CSS variables |

---

## ⚡ Features

- ✅ One-click prompt copy with toast notification
- ✅ Real-time search + category filtering
- ✅ 21 viral prompts across 8 categories (expandable)
- ✅ Blog with featured post layout
- ✅ About page with team + E-E-A-T trust signals
- ✅ Contact + prompt submission form
- ✅ Newsletter signup
- ✅ 3D floating card hero animation
- ✅ FAQ accordion (AEO-optimized)
- ✅ Sticky nav with scroll effect
- ✅ Mobile hamburger menu
- ✅ Back to top button
- ✅ Intersection Observer fade-in animations
- ✅ HTML + XML sitemaps
- ✅ robots.txt
- ✅ Vercel-ready (vercel.json with security headers + rewrites)

---

## 📄 License

MIT — free to use, modify, and deploy commercially.

---

*Built with ⚡ for the AI community*
