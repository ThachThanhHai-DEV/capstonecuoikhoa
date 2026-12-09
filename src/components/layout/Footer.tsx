import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white py-10 mt-16">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 text-sm text-slate-500 sm:flex-row">
        <div>
          <span className="font-bold text-slate-800">fiverr.</span> — Dự án thực hành Next.js &amp; CyberSoft API
        </div>
        <div className="flex items-center gap-6">
          <Link href="/" className="hover:text-slate-900">
            Trang chủ
          </Link>
          <Link href="/jobs" className="hover:text-slate-900">
            Dịch vụ
          </Link>
          <Link href="/login" className="hover:text-slate-900">
            Đăng nhập
          </Link>
        </div>
      </div>
    </footer>
  );
}