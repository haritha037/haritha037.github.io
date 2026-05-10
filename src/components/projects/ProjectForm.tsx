"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { uploadFile, generateStoragePath, deleteFileByUrl } from "@/lib/firebase/storage";
import { createProject, updateProject } from "@/lib/firebase/firestore";
import type { Project } from "@/types";

const formSchema = z.object({
  slug: z.string().min(1, "Slug is required"),
  title: z.string().min(1, "Title is required"),
  tagline: z.string().min(1, "Tagline is required"),
  description: z.string().min(1, "Description is required"),
  tags: z.string().min(1, "At least one tag is required"), // comma separated
  githubUrl: z.string().url().optional().or(z.literal("")),
  liveUrl: z.string().url().optional().or(z.literal("")),
  videoUrls: z.string().optional(), // comma separated
  featured: z.boolean().default(false),
  order: z.number().int().default(0),
});

type FormData = z.infer<typeof formSchema>;

interface ProjectFormProps {
  initialData?: Project;
  projectId?: string;
}

export default function ProjectForm({ initialData, projectId }: ProjectFormProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [coverFile, setCoverFile] = useState<File | null>(null);
  const [imageFiles, setImageFiles] = useState<File[]>([]);

  const isEdit = !!initialData && !!projectId;

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      slug: initialData?.slug || "",
      title: initialData?.title || "",
      tagline: initialData?.tagline || "",
      description: initialData?.description || "",
      tags: initialData?.tags.join(", ") || "",
      githubUrl: initialData?.githubUrl || "",
      liveUrl: initialData?.liveUrl || "",
      videoUrls: initialData?.videoUrls?.join(", ") || "",
      featured: initialData?.featured || false,
      order: initialData?.order || 0,
    },
  });

  const onSubmit = async (data: FormData) => {
    setLoading(true);
    setError("");

    try {
      if (!isEdit && !coverFile) {
        throw new Error("Cover image is required for new projects");
      }

      let coverUrl = initialData?.coverImage || "";
      let newImageUrls = [...(initialData?.images || [])];

      // Upload new cover image if provided
      if (coverFile) {
        const path = generateStoragePath("projects", coverFile);
        coverUrl = await uploadFile(coverFile, path);
        // Optional: delete old cover
        if (isEdit && initialData.coverImage) {
          await deleteFileByUrl(initialData.coverImage);
        }
      }

      // Upload extra images
      for (const file of imageFiles) {
        const path = generateStoragePath("projects", file);
        const url = await uploadFile(file, path);
        newImageUrls.push(url);
      }

      const tagsArray = data.tags.split(",").map((t) => t.trim()).filter(Boolean);
      const videosArray = data.videoUrls
        ? data.videoUrls.split(",").map((v) => v.trim()).filter(Boolean)
        : [];

      const projectData: any = {
        slug: data.slug,
        title: data.title,
        tagline: data.tagline,
        description: data.description,
        tags: tagsArray,
        videoUrls: videosArray,
        featured: data.featured,
        order: data.order,
        coverImage: coverUrl,
        images: newImageUrls,
      };

      if (data.githubUrl) projectData.githubUrl = data.githubUrl;
      if (data.liveUrl) projectData.liveUrl = data.liveUrl;

      if (isEdit) {
        await updateProject(projectId, projectData);
      } else {
        await createProject(projectData);
      }

      router.push("/admin");
    } catch (err: any) {
      setError(err.message || "An error occurred");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-6">
      {error && <div className="rounded border border-error/50 bg-error/10 p-3 text-error">{error}</div>}

      <div className="grid gap-6 md:grid-cols-2">
        <div className="flex flex-col gap-2">
          <label className="text-sm font-medium">Title</label>
          <Input {...register("title")} placeholder="My Awesome Project" />
          {errors.title && <span className="text-sm text-error">{errors.title.message}</span>}
        </div>
        <div className="flex flex-col gap-2">
          <label className="text-sm font-medium">Slug</label>
          <Input {...register("slug")} placeholder="my-awesome-project" />
          {errors.slug && <span className="text-sm text-error">{errors.slug.message}</span>}
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <label className="text-sm font-medium">Tagline</label>
        <Input {...register("tagline")} placeholder="A brief summary of the project" />
        {errors.tagline && <span className="text-sm text-error">{errors.tagline.message}</span>}
      </div>

      <div className="flex flex-col gap-2">
        <label className="text-sm font-medium">Description (Markdown)</label>
        <Textarea
          {...register("description")}
          placeholder="Detailed project description..."
          className="min-h-[200px] font-mono text-sm"
        />
        {errors.description && <span className="text-sm text-error">{errors.description.message}</span>}
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <div className="flex flex-col gap-2">
          <label className="text-sm font-medium">Tags (comma separated)</label>
          <Input {...register("tags")} placeholder="React, Node.js, AI" />
          {errors.tags && <span className="text-sm text-error">{errors.tags.message}</span>}
        </div>
        <div className="flex flex-col gap-2">
          <label className="text-sm font-medium">YouTube URLs (comma separated)</label>
          <Input {...register("videoUrls")} placeholder="https://youtube.com/watch?v=..." />
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <div className="flex flex-col gap-2">
          <label className="text-sm font-medium">GitHub URL</label>
          <Input {...register("githubUrl")} placeholder="https://github.com/..." />
        </div>
        <div className="flex flex-col gap-2">
          <label className="text-sm font-medium">Live URL</label>
          <Input {...register("liveUrl")} placeholder="https://..." />
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <div className="flex items-center gap-2">
          <input type="checkbox" id="featured" {...register("featured")} className="h-4 w-4" />
          <label htmlFor="featured" className="text-sm font-medium">Featured Project</label>
        </div>
        <div className="flex flex-col gap-2">
          <label className="text-sm font-medium">Display Order</label>
          <Input type="number" {...register("order", { valueAsNumber: true })} />
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <div className="flex flex-col gap-2">
          <label className="text-sm font-medium">Cover Image {isEdit && "(Leave empty to keep current)"}</label>
          <Input type="file" accept="image/*" onChange={(e) => setCoverFile(e.target.files?.[0] || null)} />
        </div>
        <div className="flex flex-col gap-2">
          <label className="text-sm font-medium">Additional Images</label>
          <Input type="file" accept="image/*" multiple onChange={(e) => setImageFiles(Array.from(e.target.files || []))} />
        </div>
      </div>

      <Button type="submit" isLoading={loading} size="lg" className="w-fit">
        {isEdit ? "Update Project" : "Create Project"}
      </Button>
    </form>
  );
}
