"use client";

import { useProjects } from "@/hooks/useProjects";
import { signOut } from "@/lib/firebase/auth";
import { deleteProject } from "@/lib/firebase/firestore";
import { Button } from "@/components/ui/Button";
import Link from "next/link";
import { LogOut, Plus, Edit, Trash2 } from "lucide-react";
import { useState } from "react";

export default function AdminDashboard() {
  const { projects, loading } = useProjects();
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const handleDelete = async (id: string, title: string) => {
    if (!window.confirm(`Are you sure you want to delete "${title}"?`)) return;
    
    setDeletingId(id);
    try {
      await deleteProject(id);
      window.location.reload(); // Quick refresh to update the list
    } catch (err) {
      alert("Failed to delete project");
      console.error(err);
      setDeletingId(null);
    }
  };

  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-8 px-4 py-8 sm:px-6">
      <div className="flex items-center justify-between border-b border-border pb-6">
        <div className="flex flex-col gap-1">
          <h1 className="text-3xl font-bold tracking-tight">Admin Dashboard</h1>
          <p className="text-muted">Manage your content here.</p>
        </div>
        <div className="flex items-center gap-2">
          <Button asChild variant="outline">
            <Link href="/admin/settings">
              Settings
            </Link>
          </Button>
          <Button variant="outline" onClick={() => signOut()}>
            <LogOut size={16} className="mr-2" />
            Sign Out
          </Button>
        </div>
      </div>

      {/* Projects Section */}
      <section className="flex flex-col gap-6">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold tracking-tight">Projects</h2>
          <Button asChild>
            <Link href="/admin/projects/new">
              <Plus size={16} className="mr-2" />
              New Project
            </Link>
          </Button>
        </div>

        {loading ? (
          <div className="text-sm text-muted">Loading projects...</div>
        ) : projects.length === 0 ? (
          <div className="rounded-lg border border-border bg-surface p-8 text-center text-muted">
            No projects found. Create one to get started.
          </div>
        ) : (
          <div className="grid gap-4">
            {projects.map((project) => (
              <div
                key={project.id}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-lg border border-border bg-surface p-4 transition-colors hover:border-primary/50"
              >
                <div className="flex flex-col gap-1">
                  <h3 className="font-semibold">{project.title}</h3>
                  <p className="text-sm text-muted">
                    {project.featured ? "Featured" : "Not Featured"} • Order: {project.order}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <Button asChild variant="outline" size="sm">
                    <Link href={`/admin/projects/edit?id=${project.id}`}>
                      <Edit size={14} className="mr-2" />
                      Edit
                    </Link>
                  </Button>
                  <Button
                    variant="danger"
                    size="sm"
                    onClick={() => handleDelete(project.id, project.title)}
                    isLoading={deletingId === project.id}
                  >
                    <Trash2 size={14} className="mr-2" />
                    Delete
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
