import Link from "next/link";
import { Star } from "lucide-react";
import type { CongViecViewModel } from "@/types/fiverr";

type JobCardProps = {
  job: CongViecViewModel;
};

export function JobCard({ job }: JobCardProps) {
  const rating = job.saoCongViec || job.danhGia || 5;

  return (
    <Link
      href={`/jobs/${job.id}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
    >
      <div className="aspect-[16/10] w-full overflow-hidden bg-slate-100">
        {job.hinhAnh ? (
          <img
            src={job.hinhAnh}
            alt={job.tenCongViec}
            className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-xs text-slate-400">
            Chưa có hình ảnh
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col justify-between p-4">
        <div>
          <h3 className="line-clamp-2 font-semibold text-slate-900 transition group-hover:text-emerald-700">
            {job.tenCongViec}
          </h3>
          {job.moTaNgan && (
            <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-slate-500">
              {job.moTaNgan}
            </p>
          )}
        </div>

        <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3">
          <div className="flex items-center gap-1 text-sm font-medium text-amber-500">
            <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
            <span>{rating}</span>
            <span className="text-xs text-slate-400">({job.danhGia ?? 0})</span>
          </div>

          <div className="text-right">
            <span className="block text-[11px] uppercase tracking-wider text-slate-400">
              Giá từ
            </span>
            <span className="text-base font-bold text-slate-900">
              ${job.giaTien}
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}