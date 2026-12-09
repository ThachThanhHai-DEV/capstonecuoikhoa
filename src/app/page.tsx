import Link from "next/link";
import { apiRequest } from "@/lib/api";
import type { CongViecViewModel, LoaiCongViecViewModel } from "@/types/fiverr";
import { JobCard } from "@/components/jobs/JobCard";

export default async function HomePage() {
  let categories: LoaiCongViecViewModel[] = [];
  let jobs: CongViecViewModel[] = [];
  let errorMsg = "";

  try {
    const [categoriesRes, jobsRes] = await Promise.all([
      apiRequest<LoaiCongViecViewModel[]>("/loai-cong-viec", {
        revalidate: 60,
      }),
      apiRequest<CongViecViewModel[]>("/cong-viec", {
        revalidate: 60,
      }),
    ]);

    categories = Array.isArray(categoriesRes.content)
      ? categoriesRes.content
      : [];
    jobs = Array.isArray(jobsRes.content) ? jobsRes.content : [];
  } catch (err) {
    errorMsg =
      err instanceof Error ? err.message : "Không thể tải dữ liệu từ API.";
  }

  return (
    <main>
      {/* Hero Banner */}
      <section className="bg-gradient-to-r from-slate-900 via-emerald-950 to-slate-900 px-4 py-14 text-white">
        <div className="mx-auto max-w-7xl">
          <span className="inline-block rounded-full bg-emerald-500/20 px-3 py-1 text-xs font-semibold text-emerald-300">
            Next.js App Router + CyberSoft API
          </span>
          <h1 className="mt-4 max-w-2xl text-3xl font-bold leading-tight sm:text-5xl">
            Kết nối dịch vụ số &amp; freelancer cho dự án của bạn
          </h1>
          <p className="mt-3 max-w-xl text-sm text-slate-300 sm:text-base">
            Khám phá hàng loạt dịch vụ thiết kế, lập trình, nội dung và tối ưu sản phẩm với mức giá minh bạch.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/jobs"
              className="rounded-xl bg-emerald-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald-500"
            >
              Xem tất cả dịch vụ
            </Link>
          </div>
        </div>
      </section>

      {/* Thanh danh mục loại công việc */}
      {categories.length > 0 && (
        <section className="border-b border-slate-200 bg-white px-4 py-4">
          <div className="mx-auto flex max-w-7xl items-center gap-2 overflow-x-auto pb-1">
            <span className="shrink-0 text-xs font-semibold uppercase tracking-wider text-slate-400 mr-2">
              Danh mục:
            </span>
            {categories.map((cat) => (
              <Link
                key={cat.id}
                href={`/jobs?categoryId=${cat.id}`}
                className="shrink-0 rounded-full border border-slate-200 bg-slate-50 px-3.5 py-1.5 text-xs font-medium text-slate-700 transition hover:border-emerald-600 hover:bg-emerald-50 hover:text-emerald-700"
              >
                {cat.tenLoaiCongViec}
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Danh sách dịch vụ nổi bật */}
      <section className="mx-auto max-w-7xl px-4 py-10">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">
              Dịch vụ nổi bật
            </h2>
            <p className="text-sm text-slate-500">
              Hiển thị {jobs.length} dịch vụ từ hệ thống
            </p>
          </div>
          <Link
            href="/jobs"
            className="text-sm font-semibold text-emerald-700 hover:underline"
          >
            Xem tất cả →
          </Link>
        </div>

        {errorMsg ? (
          <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
            {errorMsg}
          </div>
        ) : jobs.length === 0 ? (
          <div className="rounded-xl border border-slate-200 bg-white p-10 text-center text-sm text-slate-500">
            Chưa có dữ liệu công việc nào để hiển thị.
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {jobs.slice(0, 8).map((job) => (
              <JobCard key={job.id} job={job} />
            ))}
          </div>
        )}
      </section>
    </main>
  );
}