"use client";

import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Search, User, LogOut, ShieldCheck } from "lucide-react";
import {
  clearAuthSession,
  getAuthToken,
  getCurrentUser,
} from "@/lib/auth";
import type { ThongTinNguoiDung } from "@/types/fiverr";

export function Navbar() {
  const router = useRouter();
  const pathname = usePathname();

  const [keyword, setKeyword] = useState("");
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [user, setUser] = useState<ThongTinNguoiDung | null>(null);

  useEffect(() => {
    function syncAuth() {
      const token = getAuthToken();
      const currentUser = getCurrentUser();
      const roleUpper = String(currentUser?.role || "").toUpperCase();

      setUser(currentUser);
      setIsLoggedIn(Boolean(token || currentUser));
      setIsAdmin(Boolean(currentUser) && roleUpper === "ADMIN");
    }

    syncAuth();

    window.addEventListener("fiverr-auth-changed", syncAuth);
    window.addEventListener("storage", syncAuth);
    window.addEventListener("focus", syncAuth);

    return () => {
      window.removeEventListener("fiverr-auth-changed", syncAuth);
      window.removeEventListener("storage", syncAuth);
      window.removeEventListener("focus", syncAuth);
    };
  }, [pathname]);

  function handleSearch(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const trimmed = keyword.trim();
    if (!trimmed) {
      router.push("/jobs");
      return;
    }
    router.push(`/jobs?q=${encodeURIComponent(trimmed)}`);
  }

  function handleLogout() {
    clearAuthSession();
    setUser(null);
    setIsLoggedIn(false);
    setIsAdmin(false);
    router.push("/login");
    router.refresh();
  }

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3.5">
        {/* Logo */}
        <Link
          href="/"
          className="order-1 text-2xl font-extrabold tracking-tight text-slate-900"
        >
          fiverr<span className="text-emerald-600">.</span>
        </Link>

        {/* Ô tìm kiếm dịch vụ */}
        <form
          onSubmit={handleSearch}
          className="order-3 flex w-full min-w-0 items-center overflow-hidden rounded-xl border border-slate-300 bg-slate-50 focus-within:border-emerald-600 focus-within:bg-white md:order-2 md:max-w-xl md:flex-1"
        >
          <input
            type="text"
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            placeholder="Tìm dịch vụ thiết kế, lập trình, marketing..."
            className="w-full min-w-0 bg-transparent px-4 py-2 text-sm text-slate-900 placeholder:text-slate-400 outline-none"
          />
          <button
            type="submit"
            aria-label="Tìm kiếm"
            className="flex shrink-0 items-center gap-1.5 bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-emerald-600 cursor-pointer"
          >
            <Search className="h-4 w-4" />
            <span className="hidden sm:inline">Tìm</span>
          </button>
        </form>

        {/* Điều hướng & Tài khoản */}
        <nav className="order-2 flex items-center gap-2 sm:gap-3 text-sm font-medium text-slate-700 md:order-3">
          <Link
            href="/jobs"
            className="rounded-lg px-2 py-1.5 hover:text-emerald-700 transition"
          >
            Khám phá
          </Link>

          {isAdmin && (
            <Link
              href="/admin"
              className="inline-flex items-center gap-1 rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-800 hover:bg-emerald-100 transition"
            >
              <ShieldCheck className="h-3.5 w-3.5 text-emerald-700" />
              <span>Admin</span>
            </Link>
          )}

          {isLoggedIn ? (
            <>
              <Link
                href="/profile"
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-800 hover:border-emerald-600"
              >
                <User className="h-3.5 w-3.5 text-emerald-600" />
                <span className="max-w-[110px] truncate sm:max-w-[160px]">
                  {user?.name || "Hồ sơ"}
                </span>
              </Link>

              <button
                type="button"
                onClick={handleLogout}
                className="inline-flex items-center gap-1.5 rounded-xl bg-rose-600 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-rose-500 cursor-pointer"
              >
                <LogOut className="h-3.5 w-3.5" />
                <span>Đăng xuất</span>
              </button>
            </>
          ) : (
            <>
              <Link
                href="/login"
                className="rounded-xl px-3 py-2 text-sm font-semibold text-slate-700 hover:text-emerald-700"
              >
                Đăng nhập
              </Link>
              <Link
                href="/register"
                className="rounded-xl bg-emerald-600 px-3.5 py-2 text-sm font-semibold text-white hover:bg-emerald-500"
              >
                Đăng ký
              </Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}