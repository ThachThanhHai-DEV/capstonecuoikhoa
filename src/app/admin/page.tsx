"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ShieldCheck, Briefcase, Users, ArrowRight } from "lucide-react";
import { apiRequest } from "@/lib/api";
import { getAuthToken, getCurrentUser } from "@/lib/auth";

const MODULES = [
  {
    href: "/admin/jobs",
    title: "Quản lý công việc",
    desc: "Thêm dịch vụ mới, chỉnh sửa giá tiền, mô tả, ảnh minh họa hoặc xóa công việc.",
    icon: Briefcase,
    badgeKey: "jobs" as const,
  },
  {
    href: "/admin/users",
    title: "Quản lý người dùng",
    desc: "Xem danh sách tài khoản, tạo user mới, phân quyền USER / ADMIN hoặc xóa tài khoản.",
    icon: Users,
    badgeKey: "users" as const,
  },
];

export default function AdminDashboardPage() {
  const [adminName, setAdminName] = useState("Admin");
  const [counts, setCounts] = useState<{ jobs: number | null; users: number | null }>({
    jobs: null,
    users: null,
  });

  useEffect(() => {
    const user = getCurrentUser();
    const token = getAuthToken();
    if (user?.name) setAdminName(user.name);

    Promise.allSettled([
      apiRequest<unknown[]>("/cong-viec"),
      apiRequest<unknown[]>("/users", { userToken: token }),
    ]).then(([jobsRes, usersRes]) => {
      setCounts({
        jobs: jobsRes.status === "fulfilled" && Array.isArray(jobsRes.value.content) ? jobsRes.value.content.length : null,
        users: usersRes.status === "fulfilled" && Array.isArray(usersRes.value.content) ? usersRes.value.content.length : null,
      });
    });
  }, []);

  return (
    <main className="mx-auto max-w-6xl px-4 py-8 sm:py-10 space-y-8">
      <div className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:flex-row sm:items-center">
        <div className="space-y-1">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
            <ShieldCheck className="h-3.5 w-3.5" />
            ADMIN WORKSPACE
          </span>
          <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">Bảng điều khiển quản trị</h1>
          <p className="text-sm text-slate-500">Xin chào <strong>{adminName}</strong> — chọn phân hệ quản lý bên dưới.</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link href="/admin/jobs" className="rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-emerald-500">Quản lý công việc</Link>
          <Link href="/admin/users" className="rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-slate-800">Quản lý người dùng</Link>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {MODULES.map((mod) => {
          const Icon = mod.icon;
          const total = counts[mod.badgeKey];
          return (
            <Link key={mod.href} href={mod.href} className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-emerald-600">
              <div className="flex items-start justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
                  <Icon className="h-6 w-6" />
                </div>
                <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-700">
                  {total !== null ? `${total} mục` : "Quản lý"}
                </span>
              </div>
              <h2 className="mt-5 text-xl font-bold text-slate-900 group-hover:text-emerald-700">{mod.title}</h2>
              <p className="mt-1.5 text-sm text-slate-600">{mod.desc}</p>
              <div className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-700">
                <span>Mở trang</span>
                <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
              </div>
            </Link>
          );
        })}
      </div>
    </main>
  );
}