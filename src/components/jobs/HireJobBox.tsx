"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { apiRequest } from "@/lib/api";
import { getAuthToken, getCurrentUser } from "@/lib/auth";
import type { ThueCongViecViewModel } from "@/types/fiverr";

type HireJobBoxProps = {
  jobId: number;
  price: number;
  categoryDetailId: number;
};

export function HireJobBox({
  jobId,
  price,
  categoryDetailId,
}: HireJobBoxProps) {
  const [token, setToken] = useState<string>(() => getAuthToken());
  const [userId, setUserId] = useState<number | null>(() => {
    const u = getCurrentUser();
    return typeof u?.id === "number" ? u.id : Number(u?.id) || null;
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  useEffect(() => {
    function syncAuth() {
      setToken(getAuthToken());
      const u = getCurrentUser();
      setUserId(typeof u?.id === "number" ? u.id : Number(u?.id) || null);
    }

    syncAuth();
    window.addEventListener("fiverr-auth-changed", syncAuth);
    window.addEventListener("storage", syncAuth);
    return () => {
      window.removeEventListener("fiverr-auth-changed", syncAuth);
      window.removeEventListener("storage", syncAuth);
    };
  }, []);

  async function handleHireJob(e: React.MouseEvent<HTMLButtonElement>) {
    e.preventDefault();
    e.stopPropagation();
    setFeedback(null);

    const currentToken = token || getAuthToken();
    const currentUser = getCurrentUser();
    const currentUserId =
      userId ??
      (typeof currentUser?.id === "number"
        ? currentUser.id
        : Number(currentUser?.id) || null);

    if (!currentToken || !currentUserId) {
      setFeedback({
        type: "error",
        text: "Không tìm thấy token hoặc ID người dùng. Hãy thử đăng nhập lại.",
      });
      return;
    }

    setIsSubmitting(true);

    try {
      await apiRequest<ThueCongViecViewModel>("/thue-cong-viec", {
        method: "POST",
        userToken: currentToken,
        body: {
          id: 0,
          maCongViec: jobId,
          maNguoiThue: currentUserId,
          ngayThue: new Date().toISOString(),
          hoanThanh: false,
        },
      });

      setFeedback({
        type: "success",
        text: "Thuê dịch vụ thành công! Bạn có thể xem lại trong trang Hồ sơ.",
      });
    } catch (err) {
      setFeedback({
        type: "error",
        text:
          err instanceof Error
            ? err.message
            : "Không thể đặt thuê dịch vụ lúc này.",
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  const isLoggedIn = Boolean(token && userId);

  return (
    <div className="sticky top-24 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-5">
      <div className="flex items-baseline justify-between border-b border-slate-100 pb-4">
        <span className="text-sm font-semibold text-slate-600">
          Chi phí dịch vụ
        </span>
        <span className="text-3xl font-extrabold text-slate-900">
          ${price}
        </span>
      </div>

      <ul className="space-y-2.5 text-sm text-slate-600">
        <li className="flex items-center gap-2">
          <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
          <span>Bàn giao đúng phạm vi công việc</span>
        </li>
        <li className="flex items-center gap-2">
          <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
          <span>Theo dõi tiến độ ngay tại trang cá nhân</span>
        </li>
        <li className="flex items-center gap-2">
          <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
          <span>Mã danh mục chi tiết: #{categoryDetailId}</span>
        </li>
      </ul>

      {isLoggedIn ? (
        <button
          type="button"
          onClick={handleHireJob}
          disabled={isSubmitting}
          className="w-full rounded-xl bg-emerald-600 py-3 text-sm font-semibold text-white transition hover:bg-emerald-500 disabled:opacity-60 cursor-pointer"
        >
          {isSubmitting ? "Đang xử lý..." : "Thuê dịch vụ ngay"}
        </button>
      ) : (
        <Link
          href="/login"
          className="block w-full rounded-xl bg-slate-900 py-3 text-center text-sm font-semibold text-white transition hover:bg-emerald-600"
        >
          Đăng nhập để thuê dịch vụ
        </Link>
      )}

      {feedback && (
        <div
          className={`rounded-xl px-4 py-3 text-xs font-medium ${
            feedback.type === "success"
              ? "border border-emerald-200 bg-emerald-50 text-emerald-800"
              : "border border-red-200 bg-red-50 text-red-700"
          }`}
        >
          <p>{feedback.text}</p>
          {feedback.type === "success" && (
            <Link
              href="/profile"
              className="mt-1.5 inline-block font-semibold underline"
            >
              Đi tới trang cá nhân →
            </Link>
          )}
        </div>
      )}
    </div>
  );
}