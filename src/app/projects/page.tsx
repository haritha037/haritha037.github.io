import ProjectGridWrapper from "./ProjectGridWrapper";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Projects",
  description: "A collection of my software engineering and machine learning projects.",
};

export default function ProjectsPage() {
  return (
    <div className="flex flex-col gap-8 pb-24 pt-12">
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-4 px-4 sm:px-6">
        <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">Projects</h1>
        <p className="max-w-2xl text-lg text-muted">
          Here is a collection of my past and ongoing work. You can find more details,
          source code, and live demos where available.
        </p>
      </div>

      <section className="mx-auto w-full max-w-5xl px-4 sm:px-6">
        <ProjectGridWrapper />
      </section>
    </div>
  );
}
