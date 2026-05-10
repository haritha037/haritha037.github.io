"use client";

import { useState, useEffect } from "react";
import { getProfileSettings, updateProfileSettings, type ProfileSettings } from "@/lib/firebase/firestore";
import { uploadFile, generateStoragePath, deleteFileByUrl } from "@/lib/firebase/storage";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Loader2 } from "lucide-react";

export default function SettingsPage() {
  const [settings, setSettings] = useState<ProfileSettings | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [avatarFile, setAvatarFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  useEffect(() => {
    getProfileSettings()
      .then((data) => {
        setSettings(data);
        if (data?.avatarUrl) setPreviewUrl(data.avatarUrl);
      })
      .catch((e) => {
        console.error(e);
        setError("Failed to load settings: " + e.message);
      })
      .finally(() => setLoading(false));
  }, []);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setAvatarFile(file);
      setPreviewUrl(URL.createObjectURL(file));
    }
  };

  const handleSave = async () => {
    setSaving(true);
    setError("");
    setSuccess(false);

    try {
      let newAvatarUrl = settings?.avatarUrl;

      if (avatarFile) {
        const path = generateStoragePath("settings", avatarFile);
        newAvatarUrl = await uploadFile(avatarFile, path);
        
        // Delete old avatar if it exists
        if (settings?.avatarUrl) {
          await deleteFileByUrl(settings.avatarUrl);
        }
      }

      await updateProfileSettings({ avatarUrl: newAvatarUrl });
      setSuccess(true);
      setAvatarFile(null); // Reset file input state
    } catch (err: any) {
      setError(err.message || "Failed to save settings");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex h-[50vh] items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-8 px-4 py-8 sm:px-6">
      <div className="flex items-center gap-4 border-b border-border pb-6">
        <Link href="/admin" className="rounded-full p-2 hover:bg-surface-hover text-muted hover:text-foreground transition-colors">
          <ArrowLeft size={20} />
        </Link>
        <h1 className="text-3xl font-bold tracking-tight">Settings</h1>
      </div>

      <div className="flex flex-col gap-6">
        <h2 className="text-xl font-semibold">Profile Picture</h2>
        <p className="text-sm text-muted">This image will be displayed on the landing page hero section. It will be automatically compressed before upload.</p>
        
        {error && <div className="rounded border border-error/50 bg-error/10 p-3 text-error">{error}</div>}
        {success && <div className="rounded border border-primary/50 bg-primary/10 p-3 text-primary">Settings saved successfully!</div>}

        <div className="flex flex-col sm:flex-row gap-8 items-start">
          <div className="relative h-40 w-40 overflow-hidden rounded-2xl border border-border bg-surface-hover flex-shrink-0">
            {previewUrl ? (
              <Image src={previewUrl} alt="Profile Preview" fill className="object-cover" unoptimized />
            ) : (
              <div className="flex h-full w-full items-center justify-center text-muted text-sm">No Image</div>
            )}
          </div>
          
          <div className="flex flex-col gap-4 flex-1 w-full">
            <Input type="file" accept="image/*" onChange={handleFileChange} />
            <Button onClick={handleSave} isLoading={saving} className="w-fit">
              Save Settings
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
