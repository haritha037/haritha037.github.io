"use client";

import Link from "next/link";
import Image from "next/image";
import { Badge } from "@/components/ui/Badge";
import { Card, CardContent, CardFooter } from "@/components/ui/Card";
import type { Project } from "@/types";
import { ExternalLink, Code } from "lucide-react";

interface ProjectCardProps {
  project: Project;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <Card className="relative flex flex-col overflow-hidden transition-all duration-300 hover:shadow-md hover:border-primary/50 group">
      {/* Cover Image */}
      <div className="relative aspect-video w-full overflow-hidden bg-surface-hover">
        {project.coverImage ? (
          <Image
            src={project.coverImage}
            alt={project.title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            unoptimized
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center text-muted">
            No image
          </div>
        )}
      </div>

      <CardContent className="flex flex-col flex-1 p-5 gap-3">
        <div className="flex flex-col gap-1">
          <h3 className="text-xl font-bold leading-tight group-hover:text-primary transition-colors">
            <Link href={`/projects/detail?slug=${project.slug}`} className="after:absolute after:inset-0">
              {project.title}
            </Link>
          </h3>
          <p className="text-sm text-muted line-clamp-2">
            {project.tagline}
          </p>
        </div>

        <div className="flex flex-wrap gap-2 mt-auto pt-4">
          {project.tags.slice(0, 3).map((tag) => (
            <Badge key={tag} variant="secondary">
              {tag}
            </Badge>
          ))}
          {project.tags.length > 3 && (
            <Badge variant="outline">+{project.tags.length - 3}</Badge>
          )}
        </div>
      </CardContent>

      <CardFooter className="p-5 pt-0 flex gap-4 relative z-10">
        {project.githubUrl && (
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="text-muted hover:text-foreground flex items-center gap-1.5 text-sm font-medium transition-colors"
            title="View Source"
          >
            <Code size={16} />
            <span>Code</span>
          </a>
        )}
        {project.liveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noreferrer"
            className="text-muted hover:text-foreground flex items-center gap-1.5 text-sm font-medium transition-colors"
            title="View Live"
          >
            <ExternalLink size={16} />
            <span>Live</span>
          </a>
        )}
      </CardFooter>
    </Card>
  );
}
