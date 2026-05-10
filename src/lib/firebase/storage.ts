import {
  ref,
  uploadBytesResumable,
  getDownloadURL,
  deleteObject,
} from "firebase/storage";
import { storage } from "./config";

/**
 * Uploads a file to Firebase Storage and returns the public download URL.
 * @param file - The file to upload
 * @param path - Storage path (e.g. "projects/cover.jpg")
 * @param onProgress - Optional callback for upload progress (0-100)
 */
export async function uploadFile(
  file: File,
  path: string,
  onProgress?: (progress: number) => void
): Promise<string> {
  const storageRef = ref(storage, path);
  const uploadTask = uploadBytesResumable(storageRef, file);

  return new Promise((resolve, reject) => {
    uploadTask.on(
      "state_changed",
      (snapshot) => {
        if (onProgress) {
          const progress =
            (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
          onProgress(progress);
        }
      },
      (error) => reject(error),
      async () => {
        const url = await getDownloadURL(uploadTask.snapshot.ref);
        resolve(url);
      }
    );
  });
}

/**
 * Deletes a file from Firebase Storage using its download URL.
 * Silently ignores errors if the file doesn't exist.
 */
export async function deleteFileByUrl(url: string): Promise<void> {
  try {
    // Extract storage path from the download URL
    const urlObj = new URL(url);
    const pathEncoded = urlObj.pathname.split("/o/")[1];
    if (!pathEncoded) return;
    const path = decodeURIComponent(pathEncoded.split("?")[0]);
    const storageRef = ref(storage, path);
    await deleteObject(storageRef);
  } catch {
    // File may already be deleted or URL may be invalid — ignore
  }
}

/**
 * Generates a unique storage path for a file.
 * @param folder - e.g. "projects", "journal", "gallery"
 * @param file - The file to generate a path for
 */
export function generateStoragePath(folder: string, file: File): string {
  const ext = file.name.split(".").pop();
  const timestamp = Date.now();
  const random = Math.random().toString(36).slice(2, 8);
  return `${folder}/${timestamp}-${random}.${ext}`;
}
