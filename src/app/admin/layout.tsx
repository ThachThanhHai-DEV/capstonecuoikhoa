// src/app/admin/layout.tsx
"use client";

import { useEffect, useState, type ReactNode } from "react";
import Link from "next/link";
import { Lock } from "lucide-react";
import { getCurrentUser } from "@/lib/auth";

export default function AdminLayout({ children }: { children: ReactNode }) {
  const [status, setStatus] = useState<"loading" | "allowed" | "denied">("loading");

  useEffect(() => {
    const user = getCurrentUser();
    const isAdmin = String(user?.role || "").toUpperCase() === "ADMIN";
    setStatus(isAdmin ? "allowed" : "denied");
  }, []);

  if (status === "loading") {
    return (
      <main className="mx-auto max-w-7xl px-4 py-10">
        <div className="h-40 animate-pulse rounded-2xl bg-slate-200" />
      </main>
    );
  }

  if (status === "denied") {
    return (
      <main className="mx-auto max-w-xl px-4 py-16 text-center">
        <div className="rounded-2xl border border-rose-200 bg-white p-8 shadow-sm space-y-4">
          <Lock className="mx-auto h-8 w-8 text-rose-600" />
          <h1 className="text-xl font-bold text-slate-900">Không có quyền truy cập</h1>
          <p className="text-sm text-slate-500">Trang này yêu cầu tài khoản ADMIN.</p>
          <Link
            href="/login"
            className="inline-block rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white"
          >
            Đăng nhập tài khoản ADMIN
          </Link>
        </div>
      </main>
    );
  }

  return <>{children}</>;
}