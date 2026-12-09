import Link from "next/link";
import { ArrowLeft, Star } from "lucide-react";
import { apiRequest } from "@/lib/api";
import type { BinhLuanMoRong, CongViecViewModel } from "@/types/fiverr";
import { CommentSection } from "../../../components/jobs/CommentSection";
import { HireJobBox } from "../../../components/jobs/HireJobBox";

type JobDetailPageProps = {
  params: Promise<{ id: string }>;
};

export default async function JobDetailPage({ params }: JobDetailPageProps) {
  const { id } = await params;
  const numericId = Number(id);

  let job: CongViecViewModel | null = null;
  let comments: BinhLuanMoRong[] = [];
  let errorMsg = "";

  try {
    const jobRes = await apiRequest<CongViecViewModel | CongViecViewModel[]>(
      `/cong-viec/${numericId}`,
      { revalidate: 60 }
    );

    if (Array.isArray(jobRes.content)) {
      job = jobRes.content[0] ?? null;
    } else {
      job = jobRes.content ?? null;
    }

    try {
      const commentsRes = await apiRequest<BinhLuanMoRong[]>(
        `/binh-luan/lay-binh-luan-theo-cong-viec/${numericId}`
      );
      if (Array.isArray(commentsRes.content)) {
        comments = commentsRes.content;
      }
    } catch {
      comments = [];
    }
  } catch (err) {
    errorMsg =
      err instanceof Error
        ? err.message
        : "Không thể tải thông tin chi tiết dịch vụ.";
  }

  return (
    <main className="mx-auto max-w-7xl px-4 py-8">
      <Link
        href="/jobs"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-emerald-700 mb-6"
      >
        <ArrowLeft className="h-4 w-4" />
        Quay lại danh sách dịch vụ
      </Link>

      {errorMsg && (
        <div className="mb-6 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          {errorMsg}
        </div>
      )}

      {!job ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center">
          <h1 className="text-xl font-bold text-slate-800">
            Không tìm thấy dịch vụ #{id}
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            Vui lòng kiểm tra lại mã dịch vụ hoặc đường dẫn endpoint chi tiết trên Swagger.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          {/* Cột trái: Nội dung chi tiết & Bình luận */}
          <div className="space-y-8 lg:col-span-2">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-5">
              <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">
                {job.tenCongViec}
              </h1>

              <div className="flex flex-wrap items-center gap-4 text-sm text-slate-600">
                <span className="flex items-center gap-1 font-semibold text-amber-500">
                  <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                  {job.saoCongViec || job.danhGia || 5}
                </span>
                <span>•</span>
                <span>{job.danhGia ?? 0} lượt đánh giá</span>
                <span>•</span>
                <span>Mã dịch vụ: #{job.id}</span>
              </div>

              <div className="overflow-hidden rounded-xl border border-slate-100 bg-slate-100">
                {job.hinhAnh ? (
                  <img
                    src={job.hinhAnh}
                    alt={job.tenCongViec}
                    className="max-h-[420px] w-full object-cover"
                  />
                ) : (
                  <div className="flex h-64 items-center justify-center text-sm text-slate-400">
                    Chưa có ảnh minh họa
                  </div>
                )}
              </div>

              <div className="space-y-2 pt-2">
                <h2 className="text-lg font-bold text-slate-900">
                  Giới thiệu dịch vụ
                </h2>
                {job.moTaNgan && (
                  <p className="text-sm font-medium text-slate-700">
                    {job.moTaNgan}
                  </p>
                )}
                <p className="whitespace-pre-line text-sm leading-relaxed text-slate-600">
                  {job.moTa || "Đang cập nhật mô tả chi tiết cho dịch vụ này."}
                </p>
              </div>
            </div>

            <CommentSection jobId={job.id} initialComments={comments} />
          </div>

          {/* Cột phải: Khung gói giá & đặt thuê */}
          <aside className="lg:col-span-1">
            <HireJobBox
              jobId={job.id}
              price={job.giaTien}
              categoryDetailId={job.maChiTietLoaiCongViec}
            />
          </aside>
        </div>
      )}
    </main>
  );
}