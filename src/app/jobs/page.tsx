import Link from "next/link";
import { apiRequest } from "@/lib/api";
import type { CongViecViewModel, LoaiCongViecViewModel } from "@/types/fiverr";
import { JobCard } from "@/components/jobs/JobCard";

type JobsPageProps = {
  searchParams: Promise<{
    q?: string;
    categoryId?: string;
  }>;
};

export default async function JobsPage({ searchParams }: JobsPageProps) {
  const { q = "", categoryId = "" } = await searchParams;
  const keyword = q.trim().toLowerCase();
  const selectedCategoryId = Number(categoryId) || 0;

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
      err instanceof Error ? err.message : "Không thể tải danh sách dịch vụ.";
  }

  const filteredJobs = jobs.filter((job) => {
    const matchesKeyword = keyword
      ? (job.tenCongViec || "").toLowerCase().includes(keyword) ||
        (job.moTaNgan || "").toLowerCase().includes(keyword)
      : true;

    const matchesCategory =
      selectedCategoryId > 0
        ? job.maChiTietLoaiCongViec === selectedCategoryId
        : true;

    return matchesKeyword && matchesCategory;
  });

  const activeCategory = categories.find((c) => c.id === selectedCategoryId);

  return (
    <main className="mx-auto max-w-7xl px-4 py-10">
      {/* Tiêu đề & trạng thái bộ lọc */}
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-emerald-700">
            Khám phá dịch vụ
          </span>
          <h1 className="mt-1 text-3xl font-bold text-slate-900">
            {activeCategory
              ? activeCategory.tenLoaiCongViec
              : keyword
                ? `Kết quả cho "${q}"`
                : "Tất cả dịch vụ"}
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Tìm thấy <strong>{filteredJobs.length}</strong> dịch vụ phù hợp
          </p>
        </div>

        {(keyword || selectedCategoryId > 0) && (
          <Link
            href="/jobs"
            className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
          >
            Xóa toàn bộ lọc
          </Link>
        )}
      </div>

      {/* Bộ lọc nhanh theo loại công việc */}
      {categories.length > 0 && (
        <div className="mb-8 flex flex-wrap items-center gap-2">
          <Link
            href={keyword ? `/jobs?q=${encodeURIComponent(q)}` : "/jobs"}
            className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
              selectedCategoryId === 0
                ? "bg-slate-900 text-white"
                : "border border-slate-200 bg-white text-slate-700 hover:border-slate-400"
            }`}
          >
            Tất cả
          </Link>

          {categories.map((cat) => {
            const isSelected = cat.id === selectedCategoryId;
            const query = new URLSearchParams();
            if (keyword) query.set("q", q);
            query.set("categoryId", String(cat.id));

            return (
              <Link
                key={cat.id}
                href={`/jobs?${query.toString()}`}
                className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                  isSelected
                    ? "bg-emerald-600 text-white"
                    : "border border-slate-200 bg-white text-slate-700 hover:border-emerald-600 hover:text-emerald-700"
                }`}
              >
                {cat.tenLoaiCongViec}
              </Link>
            );
          })}
        </div>
      )}

      {/* Nội dung danh sách */}
      {errorMsg ? (
        <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          {errorMsg}
        </div>
      ) : filteredJobs.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-12 text-center">
          <p className="text-base font-medium text-slate-700">
            Không tìm thấy dịch vụ nào khớp với tiêu chí hiện tại.
          </p>
          <p className="mt-1 text-sm text-slate-500">
            Hãy thử tìm từ khóa khác hoặc bấm &ldquo;Xóa toàn bộ lọc&rdquo;.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {filteredJobs.map((job) => (
            <JobCard key={job.id} job={job} />
          ))}
        </div>
      )}
    </main>
  );
}