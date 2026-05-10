"use client";

import { useAuth } from "@/hooks/useAuth";
import { useRouter, usePathname } from "next/navigation";
import { useEffect } from "react";
import { Loader2 } from "lucide-react";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth();
  const router = useRouter();
  const pathname = usePathname();
  
  // Normalize pathname to ignore trailing slashes (e.g., "/admin/login/" -> "/admin/login")
  const normalizedPathname = pathname.endsWith("/") && pathname !== "/" 
    ? pathname.slice(0, -1) 
    : pathname;

  useEffect(() => {
    if (!loading && !user && normalizedPathname !== "/admin/login") {
      router.push("/admin/login");
    } else if (!loading && user && normalizedPathname === "/admin/login") {
      router.push("/admin");
    }
  }, [user, loading, normalizedPathname, router]);

  if (loading) {
    return (
      <div className="flex h-[50vh] w-full items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  // If not logged in and not on login page, don't render children to prevent flash
  if (!user && normalizedPathname !== "/admin/login") return null;

  return <div className="flex flex-col min-h-[80vh]">{children}</div>;
}
