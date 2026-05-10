import { Timestamp } from "firebase/firestore";

// ─── Projects ───────────────────────────────────────────────────────────────

export interface Project {
  id: string;
  slug: string;
  title: string;
  tagline: string;
  description: string; // markdown
  tags: string[];
  coverImage: string; // Firebase Storage URL
  images: string[]; // Firebase Storage URLs
  videoUrls: string[]; // YouTube embed URLs
  githubUrl?: string;
  liveUrl?: string;
  featured: boolean;
  order: number;
  createdAt: Timestamp;
  updatedAt: Timestamp;
}

export type ProjectFormData = Omit<Project, "id" | "createdAt" | "updatedAt">;

// ─── Journal ─────────────────────────────────────────────────────────────────

export interface JournalEntry {
  id: string;
  title: string;
  date: Timestamp;
  description: string; // markdown
  images: string[]; // Firebase Storage URLs
  videoUrl?: string; // YouTube URL
  tags: string[];
  createdAt: Timestamp;
  updatedAt: Timestamp;
}

export type JournalFormData = Omit<
  JournalEntry,
  "id" | "createdAt" | "updatedAt"
>;

// ─── Gallery ─────────────────────────────────────────────────────────────────

export type GalleryCategory = "music" | "dogs";
export type MediaType = "image" | "youtube";

export interface GalleryItem {
  id: string;
  category: GalleryCategory;
  title?: string;
  description?: string;
  mediaType: MediaType;
  mediaUrl: string; // Storage URL or YouTube URL
  date: Timestamp;
  createdAt: Timestamp;
}

export type GalleryFormData = Omit<GalleryItem, "id" | "createdAt">;

// ─── Auth ────────────────────────────────────────────────────────────────────

export interface AuthUser {
  uid: string;
  email: string | null;
}
