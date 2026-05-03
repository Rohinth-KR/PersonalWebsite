# Rohinth KR — Portfolio

Built with Next.js 14, Tailwind CSS, and Framer Motion.

---

## Quick Start

```bash
npm install
npm run dev
```

Open http://localhost:3000

---

## Files to personalise before launching

### 1. Add your photo
- Place your photo at `/public/rohinth.jpg`
- In `components/About.tsx`, find the comment `{/* Photo goes here */}` and uncomment the `<img>` tag

### 2. Add the background video
- Download a free looping video from https://mixkit.co or https://pexels.com/videos
  - Search: "neural network", "abstract tech", "digital dark", "particles dark"
  - Download MP4, ideally 10–20 seconds, under 10MB
- Place it at `/public/hero-bg.mp4`
- Also add a poster (first frame as jpg) at `/public/hero-poster.jpg`

### 3. Add your resume PDF
- Place your CV at `/public/Rohinth_KR_CV.pdf`

### 4. Update GitHub links in Projects.tsx
- Replace `"https://github.com/Rohinth-KR"` with the actual repo URLs for each project

### 5. Update the site URL in layout.tsx
- Find `url: "https://rohinthkr.dev"` and replace with your actual domain after deploying

### 6. OG image
- Add `/public/og-image.png` (1200x630px) — screenshot your hero section once the site is live

---

## Deploy to Vercel (Free)

```bash
npm install -g vercel
vercel
```

Or:
1. Push this folder to a GitHub repo
2. Go to https://vercel.com → New Project → Import your repo
3. Click Deploy — done. Vercel detects Next.js automatically.

Custom domain: In Vercel dashboard → Settings → Domains → add yours.

---

## Adding the AI Chatbot (Later)

When you're ready to add the RAG chatbot:
1. Build a FastAPI service with LangChain + FAISS + Groq (same stack as Digital Vakeel)
2. Deploy it on Render (free tier)
3. Add a new `components/Playground.tsx` section
4. Fetch from your FastAPI endpoint

---

## Project Structure

```
rohinth-portfolio/
├── app/
│   ├── globals.css       ← all base styles, cursor, animations
│   ├── layout.tsx        ← metadata, fonts, OG tags
│   └── page.tsx          ← assembles all sections
├── components/
│   ├── CustomCursor.tsx  ← green dot + ring cursor
│   ├── Navbar.tsx        ← sticky nav with scroll links
│   ├── Hero.tsx          ← video bg, typewriter, CTAs, stats
│   ├── Projects.tsx      ← 4 project cards with tech badges
│   ├── Research.tsx      ← Best Paper Award + certifications
│   ├── Skills.tsx        ← grouped skill clusters
│   ├── Experience.tsx    ← IMOXE timeline
│   ├── About.tsx         ← photo + bio + quick facts
│   └── Contact.tsx       ← contact links + footer
└── public/
    ├── hero-bg.mp4       ← ADD THIS (download from Mixkit/Pexels)
    ├── hero-poster.jpg   ← ADD THIS (first frame of video)
    ├── rohinth.jpg       ← ADD THIS (your photo)
    ├── Rohinth_KR_CV.pdf ← ADD THIS (your resume)
    └── og-image.png      ← ADD THIS (1200x630 screenshot)
```

---

## Fonts used
- **Syne** — display headings (aggressive, editorial)
- **DM Sans** — body text (clean, readable)
- **JetBrains Mono** — labels, code, tags

All loaded from Google Fonts in globals.css.

## Color palette
- Background: `#080A0F`
- Surface: `#0E1117`
- Card: `#12161F`
- Accent: `#00F5A0` (electric mint green)
- Text primary: `#F0F4FF`
- Text secondary: `#8892A4`
