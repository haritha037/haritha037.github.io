"use client";

import { useState, useEffect } from "react";
import { getProjects } from "@/lib/firebase/firestore";
import type { Project } from "@/types";

export function useProjects(featuredOnly = false) {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    getProjects(featuredOnly)
      .then(setProjects)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, [featuredOnly]);

  return { projects, loading, error };
}
