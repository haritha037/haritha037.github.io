"use client";

import { useState, useEffect } from "react";
import { getGalleryItems } from "@/lib/firebase/firestore";
import type { GalleryItem, GalleryCategory } from "@/types";

export function useGallery(category?: GalleryCategory) {
  const [items, setItems] = useState<GalleryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    getGalleryItems(category)
      .then(setItems)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, [category]);

  return { items, loading, error };
}
