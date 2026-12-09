"use client";

import { useState, type FormEvent } from "react";
import { Star, MessageSquare } from "lucide-react";
import type { BinhLuanMoRong } from "@/types/fiverr";

type CommentSectionProps = {
  jobId: number;
  initialComments: BinhLuanMoRong[];
};

export function CommentSection({
  jobId,
  initialComments,
}: CommentSectionProps) {
  const [comments, setComments] = useState<BinhLuanMoRong[]>(initialComments);
  const [noiDung, setNoiDung] = useState("");
  const [saoBinhLuan, setSaoBinhLuan] = useState(5);
  const [message, setMessage] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setMessage(null);

    if (!noiDung.trim()) {
      setMessage({ type: "error", text: "Vui lòng nhập nội dung đánh giá." });
      return;
    }

    setIsSubmitting(true);

    try {
      // Tạo bản ghi bình luận tạm thời trên UI để phản hồi tức thì;
      // khi nối API thật ở Giai đoạn D/E, bạn có thể gọi Server Action/API POST /binh-luan
      const newComment: BinhLuanMoRong = {
        id: Date.now(),
        maCongViec: jobId,
        maNguoiBinhLuan: 1,
        ngayBinhLuan: new Date().toISOString().slice(0, 10),
        noiDung: noiDung.trim(),
        saoBinhLuan,
        tenNguoiBinhLuan: "Người dùng hiện tại",
      };

      setComments((prev) => [newComment, ...prev]);
      setNoiDung("");
      setSaoBinhLuan(5);
      setMessage({ type: "success", text: "Đã thêm đánh giá của bạn." });
    } catch {
      setMessage({
        type: "error",
        text: "Không thể gửi bình luận lúc này.",
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="mb-6 flex items-center gap-2">
        <MessageSquare className="h-5 w-5 text-emerald-600" />
        <h2 className="text-lg font-bold text-slate-900">
          Đánh giá &amp; Bình luận ({comments.length})
        </h2>
      </div>

      {/* Form gửi bình luận */}
      <form
        onSubmit={handleSubmit}
        className="mb-8 rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-4"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <label
            htmlFor="rating"
            className="text-sm font-medium text-slate-700"
          >
            Số sao đánh giá
          </label>
          <select
            id="rating"
            value={saoBinhLuan}
            onChange={(e) => setSaoBinhLuan(Number(e.target.value))}
            className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm font-medium text-slate-800 outline-none focus:border-emerald-600"
          >
            <option value={5}>5 sao — Tuyệt vời</option>
            <option value={4}>4 sao — Tốt</option>
            <option value={3}>3 sao — Bình thường</option>
            <option value={2}>2 sao — Chưa tốt</option>
            <option value={1}>1 sao — Tệ</option>
          </select>
        </div>

        <div>
          <textarea
            rows={3}
            value={noiDung}
            onChange={(e) => setNoiDung(e.target.value)}
            placeholder="Chia sẻ trải nghiệm của bạn về dịch vụ này..."
            className="w-full rounded-xl border border-slate-300 bg-white p-3 text-sm text-slate-900 placeholder:text-slate-400 outline-none focus:border-emerald-600"
          />
        </div>

        {message && (
          <p
            className={`rounded-lg px-3.5 py-2 text-xs font-medium ${
              message.type === "success"
                ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                : "bg-red-50 text-red-700 border border-red-200"
            }`}
          >
            {message.text}
          </p>
        )}

        <div className="flex justify-end">
          <button
            type="submit"
            disabled={isSubmitting}
            className="rounded-xl bg-emerald-600 px-5 py-2 text-sm font-semibold text-white transition hover:bg-emerald-500 disabled:opacity-60 cursor-pointer"
          >
            {isSubmitting ? "Đang gửi..." : "Gửi bình luận"}
          </button>
        </div>
      </form>

      {/* Danh sách bình luận */}
      {comments.length === 0 ? (
        <p className="text-sm text-slate-500">
          Chưa có bình luận nào cho dịch vụ này. Hãy là người đầu tiên đánh giá!
        </p>
      ) : (
        <div className="divide-y divide-slate-100">
          {comments.map((item) => (
            <article key={item.id} className="py-4 first:pt-0 last:pb-0">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-100 text-xs font-bold text-emerald-800">
                    {(item.tenNguoiBinhLuan || `U${item.maNguoiBinhLuan}`)
                      .slice(0, 2)
                      .toUpperCase()}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-slate-900">
                      {item.tenNguoiBinhLuan ||
                        `Người dùng #${item.maNguoiBinhLuan}`}
                    </p>
                    <p className="text-xs text-slate-400">{item.ngayBinhLuan}</p>
                  </div>
                </div>

                <div className="flex items-center gap-1 text-xs font-semibold text-amber-500">
                  <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                  <span>{item.saoBinhLuan}</span>
                </div>
              </div>

              <p className="mt-2.5 text-sm leading-relaxed text-slate-700">
                {item.noiDung}
              </p>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}