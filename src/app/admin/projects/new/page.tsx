"use client";

import ProjectForm from "@/components/projects/ProjectForm";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NewProjectPage() {
  return (
    <div className="mx-auto flex w-full max-w-4xl flex-col gap-8 px-4 py-8 sm:px-6">
      <div className="flex items-center gap-4 border-b border-border pb-6">
        <Link href="/admin" className="rounded-full p-2 hover:bg-surface-hover text-muted hover:text-foreground transition-colors">
          <ArrowLeft size={20} />
        </Link>
        <h1 className="text-3xl font-bold tracking-tight">New Project</h1>
      </div>
      
      <ProjectForm />
    </div>
  );
}
