"use client";

import { useProjects } from "@/hooks/useProjects";
import ProjectGrid from "@/components/projects/ProjectGrid";
import { Button } from "@/components/ui/Button";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function Home() {
  const { projects, loading } = useProjects(true); // featuredOnly = true

  return (
    <div className="flex flex-col gap-24 pb-24 pt-12">
      {/* Hero Section */}
      <section className="mx-auto flex max-w-5xl flex-col items-start gap-6 px-4 sm:px-6">
        <h1 className="text-4xl font-extrabold tracking-tight sm:text-6xl animate-fade-in-left">
          Hi, I&apos;m <span className="text-primary">Haritha</span>.
        </h1>
        <p className="max-w-2xl text-lg text-muted sm:text-xl animate-fade-in" style={{ animationDelay: "100ms" }}>
          I&apos;m a 4th-year Computer Engineering undergraduate currently doing my internship at WSO2.
          I build robust software, dabble in machine learning, and enjoy creating impactful applications.
        </p>
        <div className="flex flex-wrap gap-4 animate-fade-in" style={{ animationDelay: "200ms" }}>
          <Button asChild size="lg">
            <Link href="/projects">View Projects</Link>
          </Button>
          <Button asChild variant="outline" size="lg">
            <a href="https://www.linkedin.com/in/haritha-bandara-8ba46339b/" target="_blank" rel="noreferrer">
              Let&apos;s Connect
            </a>
          </Button>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="mx-auto w-full max-w-5xl px-4 sm:px-6">
        <div className="mb-8 flex items-end justify-between">
          <div className="flex flex-col gap-2">
            <h2 className="text-3xl font-bold tracking-tight">Featured Projects</h2>
            <p className="text-muted">A selection of my recent work.</p>
          </div>
          <Link
            href="/projects"
            className="group hidden items-center gap-1 text-sm font-medium text-primary hover:underline sm:flex"
          >
            View all
            <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
        <ProjectGrid projects={projects} loading={loading} />
        <div className="mt-8 flex justify-center sm:hidden">
          <Button asChild variant="outline" className="w-full">
            <Link href="/projects">View all projects</Link>
          </Button>
        </div>
      </section>

      {/* About Highlights */}
      <section className="mx-auto w-full max-w-5xl px-4 sm:px-6">
        <div className="grid gap-12 md:grid-cols-2">
          <div className="flex flex-col gap-4">
            <h2 className="text-3xl font-bold tracking-tight">Experience</h2>
            <div className="flex flex-col gap-6">
              <div className="flex flex-col gap-1 border-l-2 border-primary/30 pl-4">
                <h3 className="font-semibold">Software Engineering Intern</h3>
                <p className="text-sm text-primary">WSO2 • Present</p>
                <p className="text-sm text-muted mt-2">
                  Working on enterprise integrations, developing robust backend solutions and learning best practices in a fast-paced environment.
                </p>
              </div>
            </div>
          </div>
          <div className="flex flex-col gap-4">
            <h2 className="text-3xl font-bold tracking-tight">Skills</h2>
            <div className="flex flex-wrap gap-2">
              {["TypeScript", "React", "Next.js", "Node.js", "Java", "Python", "Machine Learning", "Firebase", "Tailwind CSS", "Git"].map((skill) => (
                <span
                  key={skill}
                  className="rounded-md bg-surface px-3 py-1.5 text-sm font-medium border border-border"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
