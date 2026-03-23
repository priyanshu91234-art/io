# The Hazelnut Factory — Next.js Website

A full Next.js clone of [thehazelnutfactory.com](https://thehazelnutfactory.com), ready for Vercel deployment.

## 🚀 Deploy to Vercel

### Option 1: Vercel CLI
```bash
npm install -g vercel
cd thf-website
npm install
vercel
```

### Option 2: Vercel Dashboard
1. Push this folder to a GitHub repository
2. Go to [vercel.com](https://vercel.com) and click "New Project"
3. Import your GitHub repo
4. Vercel will auto-detect Next.js — click **Deploy**

---

## 🛠 Local Development

```bash
npm install
npm run dev
```
Open [http://localhost:3000](http://localhost:3000)

---

## 📁 Project Structure

```
thf-website/
├── src/
│   ├── app/
│   │   ├── layout.tsx        # Root layout + Botpress chatbot scripts
│   │   ├── page.tsx          # Homepage
│   │   ├── globals.css       # Global styles
│   │   ├── about/page.tsx    # About THF page
│   │   ├── shop/page.tsx     # Shop page
│   │   ├── gifting/page.tsx  # Gifting page
│   │   └── contact/page.tsx  # Contact page
│   ├── components/
│   │   ├── Navbar.tsx        # Sticky navbar with dropdown
│   │   ├── HeroSlider.tsx    # Auto-rotating hero banner
│   │   └── Footer.tsx        # Full footer
│   └── data/
│       └── products.ts       # All product/category data
├── next.config.js
├── tailwind.config.js
├── vercel.json
└── package.json
```

---

## 🤖 Botpress Chatbot

The chatbot is already integrated in `src/app/layout.tsx` via Next.js `<Script>` tags. It loads on every page automatically.

---

## Pages Included

| Route | Description |
|-------|-------------|
| `/` | Homepage with hero slider, collections, best sellers |
| `/about` | Brand story, team bios, factory section |
| `/shop` | All categories + featured products |
| `/gifting` | Gift boxes, occasions, corporate gifting |
| `/contact` | Contact form, address, Google Maps |

---

## 🎨 Design

- **Fonts**: Cinzel (headings), Playfair Display, Cormorant Garamond
- **Colors**: Cream `#FAF6EE`, Gold `#C9A84C`, Brown `#3D2B1F`
- **Framework**: Next.js 14 App Router + Tailwind CSS
