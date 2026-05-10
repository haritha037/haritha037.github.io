# Portfolio Site — Master Development Plan

> **Owner:** Haritha (Computer Engineering Undergraduate, WSO2 Intern)
> **Date Started:** 10 May 2026
> **Status:** Planning Phase

---

## 1. Project Vision

A personal portfolio site that:

- Showcases projects with rich markdown descriptions, images, and videos
- Features a personal journal / internship diary with daily/weekly updates
- Has a music & dogs gallery section
- Supports admin-only CMS-style editing through forms (no code changes needed to add content)
- Is fully open to public viewing, gated only for write/edit operations
- Deploys automatically to GitHub Pages on every push to `main`

---

## 2. Tech Stack Decisions

| Concern | Choice | Rationale |
|---|---|---|
| Frontend Framework | **Next.js 15** (App Router) | Modern React, file-based routing, great DX |
| Language | **TypeScript** | Type safety, better IDE support |
| Styling | **Tailwind CSS v4** | Utility-first, consistent theme, dark mode support |
| Database | **Firebase Firestore** | Free Spark plan, real-time, NoSQL, no server needed |
| File Storage | **Firebase Storage** | 1 GB free, auto-delete on replace via SDK |
| Authentication | **Firebase Auth** (Email/Password) | Free up to 50k MAU, secure, simple |
| Markdown Rendering | **react-markdown** + **remark-gfm** | Full GFM support, extensible |
| Deployment | **GitHub Pages** (static export) | Free, custom domain support |
| CI/CD | **GitHub Actions** | Auto-deploy on push to `main` |
| Version Control | **Git + GitHub** | Standard, required for GH Pages |

### Why Firebase over alternatives?

- **Firestore:** Free 50k reads/day, 20k writes/day, 1 GiB storage — more than enough for a personal portfolio
- **Storage:** 1 GB free + 10 GB/month download — sufficient for project images/videos
- **Auth:** Free Email/Password auth with no MAU concerns for personal use
- **No server needed:** Works 100% client-side, fully compatible with Next.js static export

### GitHub Pages + Next.js Static Export

Next.js supports `output: 'export'` which generates a fully static site in the `out/` directory. GitHub Pages serves this. GitHub Actions handles the build and deploy on every push.

**Limitation:** No SSR, no API routes. All data fetched client-side from Firestore. This is fine for a portfolio.

---

## 3. Site Structure / Pages

```
/                          → Landing / Hero page
/projects                  → Projects grid
/projects/[slug]           → Individual project detail page
/journal                   → Journal / internship diary (public read)
/journal/[id]              → Individual journal entry
/gallery                   → Music & Dogs gallery
/admin                     → Admin dashboard (auth-protected)
/admin/login               → Login page
/admin/projects/new        → Add new project
/admin/projects/[id]/edit  → Edit project
/admin/journal/new         → Add new journal entry
/admin/journal/[id]/edit   → Edit journal entry
/admin/gallery/new         → Add gallery item
```

---

## 4. Data Models (Firestore Collections)

### `projects` collection
```ts
{
  id: string;               // auto-generated
  slug: string;             // URL-safe identifier (e.g., "foodbuddy")
  title: string;
  tagline: string;          // short one-liner
  description: string;      // markdown content
  tags: string[];           // ["React", "Firebase", ...]
  coverImage: string;       // Firebase Storage URL
  images: string[];         // array of Storage URLs
  videoUrls: string[];      // YouTube embed URLs
  githubUrl?: string;
  liveUrl?: string;
  featured: boolean;        // show on landing page
  order: number;            // display order
  createdAt: Timestamp;
  updatedAt: Timestamp;
}
```

### `journal` collection
```ts
{
  id: string;
  title: string;
  date: Timestamp;
  description: string;      // markdown content
  images: string[];         // Firebase Storage URLs
  videoUrl?: string;        // YouTube link
  tags: string[];           // ["internship", "travel", "wso2"]
  createdAt: Timestamp;
  updatedAt: Timestamp;
}
```

### `gallery` collection
```ts
{
  id: string;
  category: "music" | "dogs";
  title?: string;
  description?: string;
  mediaType: "image" | "youtube";
  mediaUrl: string;         // Storage URL or YouTube URL
  date: Timestamp;
  createdAt: Timestamp;
}
```

---

## 5. Folder Structure (Next.js App Router)

```
portfolio/
├── .github/
│   └── workflows/
│       └── deploy.yml          # GitHub Actions CI/CD
├── public/
│   └── .nojekyll               # Required for GitHub Pages + Next.js
├── src/
│   ├── app/
│   │   ├── layout.tsx           # Root layout (theme, fonts)
│   │   ├── page.tsx             # Landing page
│   │   ├── projects/
│   │   │   ├── page.tsx         # Projects listing
│   │   │   └── [slug]/
│   │   │       └── page.tsx     # Project detail
│   │   ├── journal/
│   │   │   ├── page.tsx
│   │   │   └── [id]/
│   │   │       └── page.tsx
│   │   ├── gallery/
│   │   │   └── page.tsx
│   │   └── admin/
│   │       ├── layout.tsx       # Auth guard wrapper
│   │       ├── login/
│   │       │   └── page.tsx
│   │       ├── page.tsx         # Admin dashboard
│   │       ├── projects/
│   │       │   ├── new/page.tsx
│   │       │   └── [id]/edit/page.tsx
│   │       ├── journal/
│   │       │   ├── new/page.tsx
│   │       │   └── [id]/edit/page.tsx
│   │       └── gallery/
│   │           └── new/page.tsx
│   ├── components/
│   │   ├── ui/                  # Base reusable UI primitives
│   │   │   ├── Button.tsx
│   │   │   ├── Card.tsx
│   │   │   ├── Badge.tsx
│   │   │   ├── Modal.tsx
│   │   │   └── ...
│   │   ├── layout/
│   │   │   ├── Navbar.tsx
│   │   │   ├── Footer.tsx
│   │   │   └── ThemeToggle.tsx
│   │   ├── projects/
│   │   │   ├── ProjectCard.tsx
│   │   │   ├── ProjectGrid.tsx
│   │   │   └── ProjectForm.tsx
│   │   ├── journal/
│   │   │   ├── JournalCard.tsx
│   │   │   ├── JournalTimeline.tsx
│   │   │   └── JournalForm.tsx
│   │   ├── gallery/
│   │   │   ├── GalleryGrid.tsx
│   │   │   ├── GalleryItem.tsx
│   │   │   └── GalleryForm.tsx
│   │   └── markdown/
│   │       └── MarkdownRenderer.tsx
│   ├── lib/
│   │   ├── firebase/
│   │   │   ├── config.ts        # Firebase app initialization
│   │   │   ├── auth.ts          # Auth helpers
│   │   │   ├── firestore.ts     # Firestore helpers (CRUD)
│   │   │   └── storage.ts       # Storage helpers (upload/delete)
│   │   └── utils.ts             # General helpers (slugify, date format)
│   ├── hooks/
│   │   ├── useAuth.ts
│   │   ├── useProjects.ts
│   │   ├── useJournal.ts
│   │   └── useGallery.ts
│   ├── types/
│   │   └── index.ts             # All TypeScript interfaces
│   └── styles/
│       └── globals.css          # Tailwind base + custom CSS vars
├── next.config.ts
├── tailwind.config.ts
├── tsconfig.json
├── .env.local                   # Firebase config (gitignored)
├── .env.example                 # Template (committed)
├── .gitignore
├── CLAUDE.md
├── PLAN.md
└── README.md
```

---

## 6. Development Stages

---

### Stage 1 — MVP: Foundation + Projects (Week 1–2)

**Goal:** A working site with the core layout, project showcase, and basic admin for projects.

#### 1.1 Setup & Infrastructure
- [x] Initialize Git repository locally
- [x] Create GitHub repository
- [x] Run `npx create-next-app@latest` with TypeScript, Tailwind, App Router, ESLint
- [x] Configure `next.config.ts` for static export (`output: 'export'`, `images: { unoptimized: true }`)
- [x] Set up `.gitignore` (include `.env.local`)
- [x] Create Firebase project (Firestore + Storage + Auth)
- [x] Configure `.env.local` with Firebase credentials
- [x] Set up GitHub Actions workflow (`.github/workflows/deploy.yml`)
- [ ] Configure GitHub Pages source → GitHub Actions
- [ ] Set up GitHub Secrets for Firebase env vars
- [x] Initialize Tailwind theme (colors, fonts, dark mode via `class` strategy)
- [x] Install core dependencies:
  - `firebase`
  - `react-markdown`, `remark-gfm`, `rehype-highlight`
  - `next-themes`
  - `react-hook-form`
  - `zod`
  - `lucide-react`

#### 1.2 Design System
- [x] Define CSS custom properties for theme colors (light/dark)
- [x] Configure Tailwind with consistent color palette, spacing scale
- [x] Set up Google Fonts (Inter for body, JetBrains Mono for code)
- [x] Implement dark/light mode toggle (persisted via next-themes)
- [x] Build base UI components: `Button`, `Card`, `Badge`, `Input`, `Textarea`
- [x] Build `Navbar` with theme toggle + admin link
- [x] Build `Footer`

#### 1.3 Landing Page
- [x] Hero section (name, title, short bio, CTA buttons)
- [x] Featured Projects section (cards pulled from Firestore)
- [x] Skills / Tech section
- [x] Brief About section
- [x] Social links (GitHub, LinkedIn, email)

#### 1.4 Projects Section
- [x] Projects listing page with filter by tag
- [x] Project detail page with:
  - Cover image, full markdown description (rendered), image gallery (lightbox)
  - YouTube embed(s), GitHub/Live links, Tags

#### 1.5 Admin — Projects
- [x] Firebase Auth setup (Email/Password)
- [x] Login page (`/admin/login`)
- [x] Auth guard on `/admin/**` routes
- [x] Admin layout with sidebar navigation
- [x] Project creation form with:
  - All fields, markdown editor with live preview, cover image + image uploads
  - YouTube URL inputs, featured / order toggles
- [x] Project edit form (pre-populated), delete with Storage cleanup
- [x] Admin dashboard showing all projects

**Commit milestone:** `feat: MVP - projects showcase with admin CMS`

---

### Stage 2 — Journal / Internship Diary (Week 2–3)

**Goal:** Add the personal journal section with timeline view.

- [ ] `journal` Firestore collection + Firestore Security Rules updated
- [ ] Journal listing page with chronological timeline UI
- [ ] Journal entry detail page (markdown rendered, images, YouTube embed)
- [ ] Admin: Journal entry form (title, date, description, tags, images, video)
- [ ] Admin: Edit / delete journal entries (with Storage cleanup)
- [ ] Date filtering / tag filtering on journal page

**Commit milestone:** `feat: journal/diary section with timeline view`

---

### Stage 3 — Gallery: Music & Dogs (Week 3–4)

**Goal:** A dedicated gallery for music-related content and dog photos.

- [ ] `gallery` Firestore collection setup
- [ ] Gallery page with two tabs: **Music** | **Dogs**
- [ ] Image grid with lightbox, YouTube video embeds for music
- [ ] Admin: Gallery item form (category, image upload or YouTube URL, title, description)
- [ ] Admin: Edit / delete gallery items

**Commit milestone:** `feat: music & dogs gallery section`

---

### Stage 4 — Polish & UX Improvements (Week 4–5)

**Goal:** Make the site feel premium and production-ready.

- [ ] SEO: meta tags, OG tags, structured data per page
- [ ] Loading states / skeleton screens for all data-fetched sections
- [ ] Error boundaries and graceful fallbacks
- [ ] Image lightbox with keyboard navigation
- [ ] Smooth page transitions
- [ ] Mobile responsiveness audit and fixes
- [ ] Accessibility audit (ARIA, focus management, contrast ratios)
- [ ] Performance audit (Lighthouse)
- [ ] `404.html`, `robots.txt`, `sitemap.xml`

**Commit milestone:** `chore: polish - SEO, a11y, performance, responsiveness`

---

### Stage 5 — Advanced Admin Features (Week 5+)

- [ ] Rich text / markdown preview split-pane in forms
- [ ] Drag-and-drop image reordering
- [ ] Dashboard analytics (view counts via Firestore increment)
- [ ] Draft/publish toggle for projects and journal entries

**Commit milestone:** `feat: advanced admin - rich editor, drafts, analytics`

---

## 7. GitHub & Deployment Setup

### Step 1: Create GitHub Repository (Manual)

1. Go to [github.com/new](https://github.com/new)
2. Choose a repo name:
   - `<username>.github.io` → site lives at `https://<username>.github.io`
   - `portfolio` → site lives at `https://<username>.github.io/portfolio`
3. Set to **Public**, leave all checkboxes unchecked
4. Click **Create repository**

### Step 2: Initialize Local Git

```bash
cd /home/haritha/Desktop/projects/portfolio
git init
git add .
git commit -m "chore: initial commit - project plan and docs"
git branch -M main
git remote add origin https://github.com/<your-username>/<repo-name>.git
git push -u origin main
```

### Step 3: GitHub Pages Configuration (Manual)

Repo → **Settings** → **Pages** → **Source** → **GitHub Actions**

### Step 4: Add GitHub Secrets (Manual)

Repo → **Settings** → **Secrets and variables** → **Actions** → Add:
- `NEXT_PUBLIC_FIREBASE_API_KEY`
- `NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN`
- `NEXT_PUBLIC_FIREBASE_PROJECT_ID`
- `NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET`
- `NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID`
- `NEXT_PUBLIC_FIREBASE_APP_ID`

### Step 5: GitHub Actions Workflow (`.github/workflows/deploy.yml`)

```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: [main]
  workflow_dispatch:

permissions:
  contents: read
  pages: write
  id-token: write

concurrency:
  group: "pages"
  cancel-in-progress: false

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: "24"
          cache: "npm"
      - run: npm ci
      - name: Build
        run: npm run build
        env:
          NEXT_PUBLIC_FIREBASE_API_KEY: ${{ secrets.NEXT_PUBLIC_FIREBASE_API_KEY }}
          NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN: ${{ secrets.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN }}
          NEXT_PUBLIC_FIREBASE_PROJECT_ID: ${{ secrets.NEXT_PUBLIC_FIREBASE_PROJECT_ID }}
          NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET: ${{ secrets.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET }}
          NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID: ${{ secrets.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID }}
          NEXT_PUBLIC_FIREBASE_APP_ID: ${{ secrets.NEXT_PUBLIC_FIREBASE_APP_ID }}
      - uses: actions/upload-pages-artifact@v3
        with:
          path: ./out

  deploy:
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    runs-on: ubuntu-latest
    needs: build
    steps:
      - id: deployment
        uses: actions/deploy-pages@v4
```

---

## 8. Firebase Setup Guide

### 8.1 Create Firebase Project (Manual)

1. Go to [console.firebase.google.com](https://console.firebase.google.com)
2. **Add project** → name it → Disable Analytics (optional)

### 8.2 Enable Services (Manual)

- **Auth:** Build → Authentication → Sign-in method → Email/Password → Enable
- **Firestore:** Build → Firestore Database → Create database → Production mode → Region
- **Storage:** Build → Storage → Get started → Production mode

### 8.3 Get Config → `.env.local`

Project Settings → Your apps → Web → Register → copy config

```env
NEXT_PUBLIC_FIREBASE_API_KEY=xxx
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=xxx
NEXT_PUBLIC_FIREBASE_PROJECT_ID=xxx
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=xxx
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=xxx
NEXT_PUBLIC_FIREBASE_APP_ID=xxx
```

### 8.4 Firestore Security Rules

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /{collection}/{document=**} {
      allow read: if true;
    }
    match /projects/{doc} { allow write: if request.auth != null; }
    match /journal/{doc}   { allow write: if request.auth != null; }
    match /gallery/{doc}   { allow write: if request.auth != null; }
  }
}
```

### 8.5 Storage Security Rules

```
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    match /{allPaths=**} {
      allow read: if true;
      allow write: if request.auth != null;
    }
  }
}
```

---

## 9. Design System Spec

### Color Strategy
CSS custom properties on `:root` and `.dark` classes, referenced in Tailwind config. Single source of truth for the entire theme.

### Typography
- **Body / UI:** Inter (400, 500, 600, 700)
- **Code blocks:** JetBrains Mono

### Dark/Light Mode
- `next-themes` with `attribute="class"` strategy
- Toggle in Navbar, persisted to `localStorage`
- All colors defined as CSS vars → swap on `.dark` class

---

## 10. Git Commit Convention (Conventional Commits)

| Prefix | When to use |
|---|---|
| `feat:` | New feature |
| `fix:` | Bug fix |
| `chore:` | Setup, config, tooling |
| `style:` | CSS / visual changes |
| `refactor:` | Code restructuring |
| `docs:` | Documentation changes |
