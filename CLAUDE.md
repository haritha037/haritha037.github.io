# CLAUDE.md — Portfolio Site

> This file is for AI assistants (Claude, Gemini, etc.) working on this codebase.
> Read this file first before making any changes.

---

## Project Overview

Personal portfolio site for Haritha — a 4th year Computer Engineering undergraduate and WSO2 intern.
Built with Next.js 15 + TypeScript + Tailwind CSS v4, backed by Firebase (Firestore, Storage, Auth), deployed to GitHub Pages via GitHub Actions.

The site is:
- **Fully static** (Next.js `output: 'export'`)
- **Client-side only** — no API routes, no SSR, no server actions that require a Node server
- **Firebase-powered** — all data fetched/written client-side via the Firebase JS SDK
- **Admin-only writes** — Firebase Auth (Email/Password) guards all write operations

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 15, App Router |
| Language | TypeScript (strict) |
| Styling | Tailwind CSS v4 |
| Database | Firebase Firestore |
| File Storage | Firebase Storage |
| Authentication | Firebase Auth (Email/Password) |
| Markdown | react-markdown + remark-gfm + rehype-highlight |
| Icons | lucide-react |
| Theme | next-themes |
| Forms | react-hook-form + zod |
| Deployment | GitHub Pages (static export) |
| CI/CD | GitHub Actions |

---

## Repository Structure

```
portfolio/
├── .github/workflows/deploy.yml   # CI/CD: build + deploy to GitHub Pages
├── public/
│   └── .nojekyll                  # Prevents GitHub Pages from running Jekyll
├── src/
│   ├── app/                       # Next.js App Router pages
│   │   ├── layout.tsx             # Root layout (ThemeProvider, fonts, Navbar, Footer)
│   │   ├── page.tsx               # Landing page
│   │   ├── projects/              # Public projects pages
│   │   ├── journal/               # Public journal pages
│   │   ├── gallery/               # Public gallery page
│   │   └── admin/                 # Admin CMS (auth-protected)
│   ├── components/
│   │   ├── ui/                    # Reusable primitives (Button, Card, Badge, Modal...)
│   │   ├── layout/                # Navbar, Footer, ThemeToggle
│   │   ├── projects/              # ProjectCard, ProjectGrid, ProjectForm
│   │   ├── journal/               # JournalCard, JournalTimeline, JournalForm
│   │   ├── gallery/               # GalleryGrid, GalleryItem, GalleryForm
│   │   └── markdown/              # MarkdownRenderer
│   ├── lib/
│   │   ├── firebase/
│   │   │   ├── config.ts          # Firebase app init (reads NEXT_PUBLIC_ env vars)
│   │   │   ├── auth.ts            # signIn, signOut, onAuthStateChanged helpers
│   │   │   ├── firestore.ts       # CRUD helpers for projects, journal, gallery
│   │   │   └── storage.ts         # Upload/delete image helpers
│   │   └── utils.ts               # slugify(), formatDate(), etc.
│   ├── hooks/
│   │   ├── useAuth.ts             # Auth state hook
│   │   ├── useProjects.ts         # Firestore projects hook
│   │   ├── useJournal.ts          # Firestore journal hook
│   │   └── useGallery.ts          # Firestore gallery hook
│   ├── types/
│   │   └── index.ts               # All shared TypeScript interfaces
│   └── styles/
│       └── globals.css            # Tailwind directives + CSS custom properties
├── next.config.ts                 # output: 'export', images: { unoptimized: true }
├── tailwind.config.ts             # Theme, dark mode via class strategy
├── .env.local                     # Firebase config (NEVER commit this)
├── .env.example                   # Template of .env.local (committed)
├── PLAN.md                        # Full project development plan
└── CLAUDE.md                      # This file
```

---

## Key Architectural Decisions

### Static Export
`next.config.ts` has `output: 'export'`. This means:
- ❌ No API Routes (`route.ts` files)
- ❌ No Server Actions that require Node.js at runtime
- ❌ No `getServerSideProps` / ISR
- ❌ No Firebase Admin SDK (server-only)
- ✅ Client components (`'use client'`) with Firebase JS SDK
- ✅ Static pages generated at build time
- ✅ Dynamic data fetched client-side from Firestore

### Theming
- CSS custom properties defined on `:root` (light) and `.dark` (dark)
- Tailwind config references these via `hsl(var(--token-name))`
- `next-themes` with `attribute="class"` toggles `.dark` on `<html>`
- **Never hardcode colors** — always use theme tokens

### Firebase
- All Firebase logic is in `src/lib/firebase/`
- `config.ts` initializes the app once (singleton)
- `auth.ts`, `firestore.ts`, `storage.ts` export helper functions
- `hooks/` wrap these in React hooks for components
- Environment variables are all `NEXT_PUBLIC_` prefixed (embedded at build time)

### Admin Auth Guard
- `src/app/admin/layout.tsx` checks auth state
- If not logged in, redirects to `/admin/login`
- Only one admin account (your email/password via Firebase Auth)
- Firestore Security Rules enforce this on the backend too

---

## Environment Variables

Required in `.env.local` (see `.env.example` for template):

```
NEXT_PUBLIC_FIREBASE_API_KEY=
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=
NEXT_PUBLIC_FIREBASE_PROJECT_ID=
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=
NEXT_PUBLIC_FIREBASE_APP_ID=
```

In GitHub Actions, these are stored as **repository secrets** and injected at build time.

---

## Data Models (Firestore)

### `projects` collection
```ts
interface Project {
  id: string;
  slug: string;
  title: string;
  tagline: string;
  description: string;      // markdown
  tags: string[];
  coverImage: string;       // Firebase Storage URL
  images: string[];         // Firebase Storage URLs
  videoUrls: string[];      // YouTube embed URLs
  githubUrl?: string;
  liveUrl?: string;
  featured: boolean;
  order: number;
  createdAt: Timestamp;
  updatedAt: Timestamp;
}
```

### `journal` collection
```ts
interface JournalEntry {
  id: string;
  title: string;
  date: Timestamp;
  description: string;      // markdown
  images: string[];         // Firebase Storage URLs
  videoUrl?: string;        // YouTube URL
  tags: string[];
  createdAt: Timestamp;
  updatedAt: Timestamp;
}
```

### `gallery` collection
```ts
interface GalleryItem {
  id: string;
  category: 'music' | 'dogs';
  title?: string;
  description?: string;
  mediaType: 'image' | 'youtube';
  mediaUrl: string;
  date: Timestamp;
  createdAt: Timestamp;
}
```

---

## Coding Standards & Conventions

### TypeScript
- Strict mode is ON (`"strict": true` in tsconfig)
- No `any` — use proper types or `unknown`
- All interfaces go in `src/types/index.ts`
- Import paths use `@/` alias (e.g., `@/components/ui/Button`)

### Component Rules
- All components are in `src/components/`, grouped by feature
- Base UI primitives in `src/components/ui/` — keep them dumb and reusable
- Client components must have `'use client'` at the top
- Server components (no data fetching, no interactivity) have no directive

### Styling Rules
- **Only use Tailwind classes** — no inline styles, no CSS modules
- Colors from theme tokens only — never raw hex/rgb
- Dark mode: `dark:` prefix in class list
- Responsive: mobile-first (`sm:`, `md:`, `lg:`)
- All spacing from Tailwind scale (no arbitrary values unless absolutely necessary)

### File Naming
- Components: `PascalCase.tsx` (e.g., `ProjectCard.tsx`)
- Hooks: `camelCase.ts` starting with `use` (e.g., `useAuth.ts`)
- Utilities: `camelCase.ts` (e.g., `utils.ts`)
- Next.js pages: `page.tsx`, `layout.tsx`, `loading.tsx`, `error.tsx`

### Git Commits (Conventional Commits)
```
feat: add journal timeline view
fix: resolve dark mode flash on initial load
chore: add Firebase config helpers
style: improve hero section spacing
refactor: extract ProjectCard to separate component
docs: update CLAUDE.md with data models
```

---

## Firebase Security Rules

### Firestore
```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /{collection}/{document=**} {
      allow read: if true;                          // Public reads
    }
    match /projects/{doc} { allow write: if request.auth != null; }
    match /journal/{doc}  { allow write: if request.auth != null; }
    match /gallery/{doc}  { allow write: if request.auth != null; }
  }
}
```

### Storage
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

## Image Replacement Policy

When replacing an image in the admin:
1. Upload the new image to Firebase Storage
2. Update the Firestore document with the new URL
3. **Delete the old image from Storage** using the old URL

The `src/lib/firebase/storage.ts` `deleteFileByUrl()` helper handles step 3. Always call it when replacing images.

---

## Local Development

```bash
npm run dev          # Start dev server at http://localhost:3000
npm run build        # Build static export (output in ./out)
npm run lint         # Run ESLint
```

Requires `.env.local` with Firebase credentials.

---

## Deployment

Push to `main` branch → GitHub Actions builds → deploys to GitHub Pages automatically.
See `.github/workflows/deploy.yml` and `PLAN.md §7` for full setup guide.

---

## Current Development Stage

See `PLAN.md` for the full stage breakdown. Check off items as they are completed.
