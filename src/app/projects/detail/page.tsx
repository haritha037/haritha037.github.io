"use client";

import { useEffect, useState, Suspense } from "react";
import { useSearchParams, notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ExternalLink, Code } from "lucide-react";
import { getProjectBySlug } from "@/lib/firebase/firestore";
import type { Project } from "@/types";
import { Badge } from "@/components/ui/Badge";
import { Skeleton } from "@/components/ui/Skeleton";
import MarkdownRenderer from "@/components/markdown/MarkdownRenderer";
import { getYouTubeEmbedUrl } from "@/lib/utils";

function ProjectDetailsContent() {
  const searchParams = useSearchParams();
  const slug = searchParams.get("slug");

  const [project, setProject] = useState<Project | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!slug) {
      setLoading(false);
      return;
    }
    getProjectBySlug(slug)
      .then((p) => {
        if (!p) notFound();
        setProject(p);
      })
      .finally(() => setLoading(false));
  }, [slug]);

  if (loading) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
        <div className="flex flex-col gap-6">
          <Skeleton className="h-6 w-24" />
          <Skeleton className="h-12 w-3/4" />
          <div className="flex gap-2">
            <Skeleton className="h-6 w-16 rounded-full" />
            <Skeleton className="h-6 w-16 rounded-full" />
          </div>
          <Skeleton className="aspect-video w-full rounded-xl" />
          <div className="space-y-4">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-2/3" />
          </div>
        </div>
      </div>
    );
  }

  if (!project) return <div className="text-center py-24 text-muted">Project not found</div>;

  return (
    <article className="mx-auto flex max-w-4xl flex-col gap-10 px-4 py-12 sm:px-6">
      {/* Header */}
      <div className="flex flex-col gap-6">
        <Link
          href="/projects"
          className="inline-flex w-fit items-center gap-2 text-sm text-muted hover:text-foreground transition-colors"
        >
          <ArrowLeft size={16} />
          Back to Projects
        </Link>
        <div className="flex flex-col gap-4">
          <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">
            {project.title}
          </h1>
          <p className="text-xl text-muted">{project.tagline}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <Badge key={tag}>{tag}</Badge>
          ))}
        </div>
        
        <div className="flex gap-4 pt-2">
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-sm font-medium hover:text-primary transition-colors"
            >
              <Code size={18} />
              View Source
            </a>
          )}
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-sm font-medium hover:text-primary transition-colors"
            >
              <ExternalLink size={18} />
              View Live
            </a>
          )}
        </div>
      </div>

      {/* Main Cover */}
      {project.coverImage && (
        <div className="relative aspect-video w-full overflow-hidden rounded-xl border border-border bg-surface-hover">
          <Image
            src={project.coverImage}
            alt={`${project.title} cover`}
            fill
            className="object-cover"
            unoptimized
            priority
          />
        </div>
      )}

      {/* Content */}
      <div className="flex flex-col gap-8">
        <MarkdownRenderer content={project.description} />
      </div>

      {/* Videos */}
      {project.videoUrls && project.videoUrls.length > 0 && (
        <div className="flex flex-col gap-6">
          <h2 className="text-2xl font-bold tracking-tight">Videos</h2>
          <div className="grid gap-6 md:grid-cols-2">
            {project.videoUrls.map((url, i) => (
              <div key={i} className="relative aspect-video w-full overflow-hidden rounded-xl border border-border bg-black">
                <iframe
                  src={getYouTubeEmbedUrl(url)}
                  title={`${project.title} video ${i + 1}`}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="absolute inset-0 h-full w-full border-0"
                />
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Extra Images */}
      {project.images && project.images.length > 0 && (
        <div className="flex flex-col gap-6">
          <h2 className="text-2xl font-bold tracking-tight">Gallery</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {project.images.map((img, i) => (
              <div key={i} className="relative aspect-video w-full overflow-hidden rounded-xl border border-border bg-surface-hover">
                <Image
                  src={img}
                  alt={`${project.title} screenshot ${i + 1}`}
                  fill
                  className="object-cover"
                  unoptimized
                />
              </div>
            ))}
          </div>
        </div>
      )}
    </article>
  );
}

export default function ProjectDetailsPage() {
  return (
    <Suspense fallback={<div className="flex h-64 items-center justify-center text-muted">Loading project...</div>}>
      <ProjectDetailsContent />
    </Suspense>
  );
}
