# Bbettr Agency — Starter Template

A production-ready **Next.js 15 + TypeScript + Tailwind CSS** starter template built by Bbettr Agency. Use it as the foundation for new client websites so every project ships fast, SEO-optimized, mobile-first, and Vercel-ready from day one.

**🌐 Live demo:** [bbettr-starter-template.vercel.app](https://bbettr-starter-template.vercel.app)
**📦 Repository:** [github.com/bbettr-agency/bbettr-starter-template](https://github.com/bbettr-agency/bbettr-starter-template)

## ✨ Features

- **Next.js 15** App Router with React 19 Server Components
- **TypeScript** in strict mode
- **Tailwind CSS v4** with a centralized brand design-token theme
- **SEO built in** — dynamic metadata, canonical URLs, `sitemap.xml`, `robots.txt`, Open Graph + Twitter cards, and JSON-LD schema markup
- **Dynamically generated Open Graph image** (`app/opengraph-image.tsx`)
- **Mobile-first, responsive** layout, navigation, and footer
- **Reusable component library** (Hero, CTA, Contact form, Navbar, Footer, Button, Container, Section)
- **Functional contact form** with client + server validation, honeypot spam protection, and an API route
- **Performance & Core Web Vitals** focused — font optimization, image formats, security headers
- **Accessibility** — skip link, focus rings, semantic landmarks, reduced-motion support

## 📁 Project Structure

```
.
├── app/                      # Routes, layouts, metadata (App Router)
│   ├── about/                # About page
│   ├── services/             # Services page
│   ├── contact/              # Contact page
│   ├── api/contact/          # Contact form submission endpoint
│   ├── layout.tsx            # Root layout (Navbar, Footer, global schema)
│   ├── page.tsx              # Home page
│   ├── sitemap.ts            # Generates /sitemap.xml
│   ├── robots.ts             # Generates /robots.txt
│   ├── opengraph-image.tsx   # Generated social share image
│   ├── icon.svg              # Favicon
│   └── not-found.tsx         # 404 page
├── components/               # Reusable React components
│   ├── ui/                   # Primitives (Button, Container, Section)
│   ├── Navbar.tsx            # Responsive navigation
│   ├── Footer.tsx            # Responsive footer
│   ├── Hero.tsx              # Hero section
│   ├── CTA.tsx               # Call-to-action section
│   ├── ContactForm.tsx       # Contact form
│   └── JsonLd.tsx            # JSON-LD structured data renderer
├── lib/                      # Config, data, and helpers
│   ├── site.ts               # Single source of truth for site config + nav
│   ├── metadata.ts           # createMetadata() helper
│   ├── schema.ts             # JSON-LD schema builders
│   └── content.ts            # Shared page content (services, stats, etc.)
├── public/                   # Static assets
├── styles/                   # Global styles + Tailwind theme tokens
│   └── globals.css
├── next.config.ts            # Next.js config + security headers
├── vercel.json               # Vercel deployment config
└── .env.example              # Environment variable template
```

## 🚀 Getting Started

### Prerequisites

- Node.js **18.18+** (20 LTS recommended)

### Install & run

```bash
npm install
cp .env.example .env.local   # then edit values
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Available scripts

| Script              | Description                          |
| ------------------- | ------------------------------------ |
| `npm run dev`       | Start the local dev server           |
| `npm run build`     | Create a production build            |
| `npm run start`     | Serve the production build           |
| `npm run lint`      | Run ESLint                           |
| `npm run typecheck` | Type-check with the TypeScript compiler |

## 🧬 Cloning This Template for a New Client Project

This repo is designed to be cloned and rebranded quickly. There are two common ways to do it.

### Option A — Clone with Git, then re-initialize history

```bash
# 1. Clone the template into a new project folder
git clone https://github.com/bbettr-agency/bbettr-starter-template.git my-client-site
cd my-client-site

# 2. Start a fresh Git history for the client
rm -rf .git
git init
git add -A
git commit -m "Initial commit from Bbettr starter template"

# 3. Point it at the client's new remote
git remote add origin <client-repo-url>
git push -u origin main
```

### Option B — Use it as a GitHub "Template repository"

1. Push this repo to GitHub.
2. In **Settings → General**, enable **Template repository**.
3. For each new project, click **Use this template → Create a new repository**.

### Then rebrand the new project

Most customization lives in a few files:

1. **`lib/site.ts`** — update `name`, `url`, `description`, `tagline`, `email`, `phone`, `address`, and `social` links. This single file feeds metadata, sitemap, robots, schema, navigation, and the footer.
2. **`lib/content.ts`** — replace `services`, `stats`, `process`, and `values` with the client's real content.
3. **`styles/globals.css`** — adjust the `@theme` brand color tokens (`--color-brand-*`) and fonts.
4. **`app/icon.svg`** — swap in the client's favicon/logo mark.
5. **`package.json`** — update `name`, `description`, and `author`.
6. **`.env.example` / `.env.local`** — set `NEXT_PUBLIC_SITE_URL` to the client's production domain.
7. **Pages in `app/`** — refine page copy as needed.

> Tip: Since `lib/site.ts` and `lib/content.ts` are the source of truth, a basic rebrand is often just editing those two files plus the theme tokens.

### Wire up the contact form

The contact form posts to `app/api/contact/route.ts`, which currently validates input and logs submissions server-side. To deliver messages, plug in a provider (e.g. [Resend](https://resend.com), SendGrid, or a CRM webhook) inside that route and read any keys from environment variables.

## 🌐 Deploying to Vercel

This template is optimized for [Vercel](https://vercel.com).

1. Push the project to a Git provider (GitHub/GitLab/Bitbucket).
2. In Vercel, **Add New → Project** and import the repository.
3. Framework preset is detected automatically (**Next.js**). No build config changes needed.
4. Add the environment variable **`NEXT_PUBLIC_SITE_URL`** = your production domain (e.g. `https://www.example.com`).
5. Click **Deploy**.

Or deploy from the CLI:

```bash
npm i -g vercel
vercel          # preview deployment
vercel --prod   # production deployment
```

### Environment variables

| Variable               | Required | Description                                                        |
| ---------------------- | -------- | ------------------------------------------------------------------ |
| `NEXT_PUBLIC_SITE_URL` | Yes      | Public production URL, used for canonicals, sitemap, robots, and OG tags. Falls back to the Vercel URL, then `localhost`. |

## ✅ Pre-launch Checklist

- [ ] Updated `lib/site.ts` with real business details
- [ ] Replaced content in `lib/content.ts`
- [ ] Set brand colors in `styles/globals.css`
- [ ] Swapped the favicon in `app/icon.svg`
- [ ] Set `NEXT_PUBLIC_SITE_URL` in the deployment environment
- [ ] Connected the contact form to an email/CRM provider
- [ ] Verified `npm run build`, `npm run lint`, and `npm run typecheck` pass
- [ ] Confirmed `/sitemap.xml` and `/robots.txt` resolve in production

---

Built with ❤️ by **Bbettr Agency**.
