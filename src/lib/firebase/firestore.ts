import {
  collection,
  doc,
  addDoc,
  updateDoc,
  deleteDoc,
  getDocs,
  getDoc,
  query,
  where,
  orderBy,
  serverTimestamp,
  type QueryConstraint,
} from "firebase/firestore";
import { db } from "./config";
import type { Project, JournalEntry, GalleryItem } from "@/types";

// ─── Projects ───────────────────────────────────────────────────────────────

const projectsCol = collection(db, "projects");

export async function getProjects(featuredOnly = false): Promise<Project[]> {
  const snap = await getDocs(query(projectsCol, orderBy("order", "asc")));
  let projects = snap.docs.map((d) => ({ id: d.id, ...d.data() }) as Project);
  
  if (featuredOnly) {
    projects = projects.filter((p) => p.featured);
  }
  
  return projects;
}

export async function getProjectBySlug(
  slug: string
): Promise<Project | null> {
  const snap = await getDocs(
    query(projectsCol, where("slug", "==", slug))
  );
  if (snap.empty) return null;
  const d = snap.docs[0];
  return { id: d.id, ...d.data() } as Project;
}

export async function createProject(
  data: Omit<Project, "id" | "createdAt" | "updatedAt">
): Promise<string> {
  const ref = await addDoc(projectsCol, {
    ...data,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });
  return ref.id;
}

export async function updateProject(
  id: string,
  data: Partial<Omit<Project, "id" | "createdAt">>
): Promise<void> {
  await updateDoc(doc(db, "projects", id), {
    ...data,
    updatedAt: serverTimestamp(),
  });
}

export async function deleteProject(id: string): Promise<void> {
  await deleteDoc(doc(db, "projects", id));
}

// ─── Journal ─────────────────────────────────────────────────────────────────

const journalCol = collection(db, "journal");

export async function getJournalEntries(): Promise<JournalEntry[]> {
  const snap = await getDocs(
    query(journalCol, orderBy("date", "desc"))
  );
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }) as JournalEntry);
}

export async function getJournalEntry(id: string): Promise<JournalEntry | null> {
  const snap = await getDoc(doc(db, "journal", id));
  if (!snap.exists()) return null;
  return { id: snap.id, ...snap.data() } as JournalEntry;
}

export async function createJournalEntry(
  data: Omit<JournalEntry, "id" | "createdAt" | "updatedAt">
): Promise<string> {
  const ref = await addDoc(journalCol, {
    ...data,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });
  return ref.id;
}

export async function updateJournalEntry(
  id: string,
  data: Partial<Omit<JournalEntry, "id" | "createdAt">>
): Promise<void> {
  await updateDoc(doc(db, "journal", id), {
    ...data,
    updatedAt: serverTimestamp(),
  });
}

export async function deleteJournalEntry(id: string): Promise<void> {
  await deleteDoc(doc(db, "journal", id));
}

// ─── Gallery ─────────────────────────────────────────────────────────────────

const galleryCol = collection(db, "gallery");

export async function getGalleryItems(
  category?: "music" | "dogs"
): Promise<GalleryItem[]> {
  const constraints: QueryConstraint[] = [orderBy("date", "desc")];
  if (category) constraints.unshift(where("category", "==", category));
  const snap = await getDocs(query(galleryCol, ...constraints));
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }) as GalleryItem);
}

export async function createGalleryItem(
  data: Omit<GalleryItem, "id" | "createdAt">
): Promise<string> {
  const ref = await addDoc(galleryCol, {
    ...data,
    createdAt: serverTimestamp(),
  });
  return ref.id;
}

export async function updateGalleryItem(
  id: string,
  data: Partial<Omit<GalleryItem, "id" | "createdAt">>
): Promise<void> {
  await updateDoc(doc(db, "gallery", id), data);
}

export async function deleteGalleryItem(id: string): Promise<void> {
  await deleteDoc(doc(db, "gallery", id));
}

// ─── Settings ────────────────────────────────────────────────────────────────

export interface ProfileSettings {
  avatarUrl?: string;
  // Can add bio, name, etc. later if needed
}

export async function getProfileSettings(): Promise<ProfileSettings | null> {
  const snap = await getDoc(doc(db, "settings", "profile"));
  if (!snap.exists()) return null;
  return snap.data() as ProfileSettings;
}

export async function updateProfileSettings(data: ProfileSettings): Promise<void> {
  // Use updateDoc if it exists, or setDoc with merge if it doesn't
  const { setDoc } = await import("firebase/firestore");
  await setDoc(doc(db, "settings", "profile"), data, { merge: true });
}
