"use client";

import { useProjects } from "@/hooks/useProjects";
import ProjectGrid from "@/components/projects/ProjectGrid";

export default function ProjectGridWrapper() {
  const { projects, loading } = useProjects(false);
  return <ProjectGrid projects={projects} loading={loading} />;
}
