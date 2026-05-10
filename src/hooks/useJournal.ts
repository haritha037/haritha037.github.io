"use client";

import { useState, useEffect } from "react";
import { getJournalEntries } from "@/lib/firebase/firestore";
import type { JournalEntry } from "@/types";

export function useJournal() {
  const [entries, setEntries] = useState<JournalEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    getJournalEntries()
      .then(setEntries)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, []);

  return { entries, loading, error };
}
