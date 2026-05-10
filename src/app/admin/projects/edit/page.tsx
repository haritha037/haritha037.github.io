"use client";

import { useEffect, useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { doc, getDoc } from "firebase/firestore";
import { db } from "@/lib/firebase/config";
import type { Project } from "@/types";
import ProjectForm from "@/components/projects/ProjectForm";
import Link from "next/link";
import { ArrowLeft, Loader2 } from "lucide-react";

function EditProjectContent() {
  const searchParams = useSearchParams();
  const id = searchParams.get("id");
  
  const [project, setProject] = useState<Project | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) {
      setLoading(false);
      return;
    }
    const fetchProject = async () => {
      try {
        const snap = await getDoc(doc(db, "projects", id));
        if (snap.exists()) {
          setProject({ id: snap.id, ...snap.data() } as Project);
        }
      } finally {
        setLoading(false);
      }
    };
    fetchProject();
  }, [id]);

  if (loading) {
    return (
      <div className="flex h-64 items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!project) {
    return <div className="p-8 text-center text-error">Project not found</div>;
  }

  return (
    <div className="mx-auto flex w-full max-w-4xl flex-col gap-8 px-4 py-8 sm:px-6">
      <div className="flex items-center gap-4 border-b border-border pb-6">
        <Link href="/admin" className="rounded-full p-2 hover:bg-surface-hover text-muted hover:text-foreground transition-colors">
          <ArrowLeft size={20} />
        </Link>
        <h1 className="text-3xl font-bold tracking-tight">Edit Project: {project.title}</h1>
      </div>
      
      <ProjectForm initialData={project} projectId={project.id} />
    </div>
  );
}

export default function EditProjectPage() {
  return (
    <Suspense fallback={<div className="flex h-64 items-center justify-center"><Loader2 className="h-8 w-8 animate-spin text-primary" /></div>}>
      <EditProjectContent />
    </Suspense>
  );
}
