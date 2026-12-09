"use client";

import { useEffect, useState, useCallback } from "react";
import Link from "next/link";
import { User, Briefcase, CheckCircle, Clock, Trash2 } from "lucide-react";
import { apiRequest } from "@/lib/api";
import { clearAuthSession, getAuthToken, getCurrentUser } from "@/lib/auth";
import type { ThongTinNguoiDung } from "@/types/fiverr";

type HiredJobApiItem = {
  id: number;
  ngayThue: string;
  hoanThanh: boolean;
  maCongViec?: number;
  congViec?: {
    id: number;
    tenCongViec: string;
    giaTien?: number;
    hinhAnh?: string;
    moTaNgan?: string;
    saoCongViec?: number;
    danhGia?: number;
  };
};

type HiredJobDisplayItem = {
  id: number;
  maCongViec: number;
  tenCongViec: string;
  giaTien?: number;
  ngayThue: string;
  hoanThanh: boolean;
};

export default function ProfilePage() {
  const [user, setUser] = useState<ThongTinNguoiDung | null>(null);
  const [token, setToken] = useState("");
  const [hiredJobs, setHiredJobs] = useState<HiredJobDisplayItem[]>([]);
  const [loadingJobs, setLoadingJobs] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [initialized, setInitialized] = useState(false);

  const loadHiredJobs = useCallback(async (authToken: string) => {
    if (!authToken) return;
    setLoadingJobs(true);
    setErrorMsg("");

    try {
      const res = await apiRequest<HiredJobApiItem[]>(
        "/thue-cong-viec/lay-danh-sach-da-thue",
        { userToken: authToken }
      );

      const rawList = Array.isArray(res.content) ? res.content : [];

      const mappedList: HiredJobDisplayItem[] = rawList.map((item) => {
        const jobId = item.maCongViec ?? item.congViec?.id ?? 0;
        return {
          id: item.id,
          maCongViec: jobId,
          tenCongViec:
            item.congViec?.tenCongViec || `Dịch vụ mã #${jobId}`,
          giaTien: item.congViec?.giaTien,
          ngayThue: item.ngayThue,
          hoanThanh: Boolean(item.hoanThanh),
        };
      });

      setHiredJobs(mappedList);
    } catch (err) {
      setErrorMsg(
        err instanceof Error
          ? err.message
          : "Không thể tải danh sách dịch vụ đã thuê."
      );
    } finally {
      setLoadingJobs(false);
    }
  }, []);

  useEffect(() => {
    const currentUser = getCurrentUser();
    const currentToken = getAuthToken();
    setUser(currentUser);
    setToken(currentToken);
    setInitialized(true);

    if (currentToken) {
      loadHiredJobs(currentToken);
    }
  }, [loadHiredJobs]);

  async function handleCompleteJob(maThueCongViec: number) {
    setErrorMsg("");
    try {
      await apiRequest(`/thue-cong-viec/hoan-thanh-cong-viec/${maThueCongViec}`, {
        method: "POST",
        userToken: token,
      });
      await loadHiredJobs(token);
    } catch (err) {
      setErrorMsg(
        err instanceof Error ? err.message : "Không thể cập nhật trạng thái."
      );
    }
  }

  async function handleCancelHire(id: number) {
    setErrorMsg("");
    try {
      await apiRequest(`/thue-cong-viec/${id}`, {
        method: "DELETE",
        userToken: token,
      });
      await loadHiredJobs(token);
    } catch (err) {
      setErrorMsg(
        err instanceof Error ? err.message : "Không thể hủy đơn thuê."
      );
    }
  }

  if (!initialized) {
    return (
      <main className="mx-auto max-w-6xl px-4 py-10">
        <div className="h-48 animate-pulse rounded-2xl bg-slate-200" />
      </main>
    );
  }

  if (!user) {
    return (
      <main className="mx-auto max-w-3xl px-4 py-16 text-center">
        <div className="rounded-2xl border border-slate-200 bg-white p-10 shadow-sm space-y-4">
          <h1 className="text-2xl font-bold text-slate-900">
            Bạn chưa đăng nhập
          </h1>
          <p className="text-sm text-slate-500">
            Vui lòng đăng nhập để xem thông tin hồ sơ và các dịch vụ bạn đã thuê.
          </p>
          <div className="pt-2">
            <Link
              href="/login"
              className="inline-block rounded-xl bg-emerald-600 px-6 py-2.5 text-sm font-semibold text-white hover:bg-emerald-500"
            >
              Đăng nhập ngay
            </Link>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-6xl px-4 py-10">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        {/* Cột trái: Thông tin cá nhân */}
        <aside className="lg:col-span-1">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-5">
            <div className="flex items-center gap-3">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                <User className="h-7 w-7" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-slate-900">
                  {user.name}
                </h1>
                <p className="text-xs font-medium uppercase tracking-wider text-emerald-700">
                  {user.role || "USER"}
                </p>
              </div>
            </div>

            <div className="space-y-2 border-t border-slate-100 pt-4 text-sm text-slate-600">
              <p>
                <strong className="text-slate-800">Email:</strong> {user.email}
              </p>
              {user.phone && (
                <p>
                  <strong className="text-slate-800">Điện thoại:</strong>{" "}
                  {user.phone}
                </p>
              )}
              {user.birthday && (
                <p>
                  <strong className="text-slate-800">Ngày sinh:</strong>{" "}
                  {user.birthday}
                </p>
              )}
              <p>
                <strong className="text-slate-800">Giới tính:</strong>{" "}
                {user.gender === undefined
                  ? "Chưa cập nhật"
                  : user.gender
                    ? "Nam"
                    : "Nữ"}
              </p>
            </div>

            <div className="flex gap-2 pt-2">
              <button
                type="button"
                onClick={() => loadHiredJobs(token)}
                className="flex-1 rounded-xl border border-slate-300 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
              >
                Tải lại danh sách
              </button>
              <button
                type="button"
                onClick={() => {
                  clearAuthSession();
                  setUser(null);
                  setToken("");
                  setHiredJobs([]);
                }}
                className="rounded-xl bg-rose-50 px-3 py-2 text-xs font-semibold text-rose-700 hover:bg-rose-100 cursor-pointer"
              >
                Đăng xuất
              </button>
            </div>
          </div>
        </aside>

        {/* Cột phải: Danh sách dịch vụ đã thuê */}
        <section className="lg:col-span-2">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="mb-6 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Briefcase className="h-5 w-5 text-emerald-600" />
                <h2 className="text-lg font-bold text-slate-900">
                  Dịch vụ đã thuê ({hiredJobs.length})
                </h2>
              </div>
              <Link
                href="/jobs"
                className="text-sm font-semibold text-emerald-700 hover:underline"
              >
                + Thuê thêm dịch vụ
              </Link>
            </div>

            {errorMsg && (
              <div className="mb-4 rounded-xl border border-amber-200 bg-amber-50 p-4 text-xs text-amber-800">
                {errorMsg}
              </div>
            )}

            {loadingJobs ? (
              <div className="space-y-3">
                {Array.from({ length: 3 }).map((_, i) => (
                  <div
                    key={i}
                    className="h-20 animate-pulse rounded-xl bg-slate-100"
                  />
                ))}
              </div>
            ) : hiredJobs.length === 0 ? (
              <div className="rounded-xl border border-dashed border-slate-200 p-10 text-center">
                <p className="text-sm font-medium text-slate-600">
                  Bạn chưa thuê dịch vụ nào.
                </p>
                <Link
                  href="/jobs"
                  className="mt-3 inline-block rounded-xl bg-emerald-600 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-500"
                >
                  Khám phá dịch vụ ngay
                </Link>
              </div>
            ) : (
              <div className="space-y-4">
                {hiredJobs.map((item) => (
                  <div
                    key={item.id}
                    className="flex flex-col justify-between gap-4 rounded-xl border border-slate-200 p-4 sm:flex-row sm:items-center"
                  >
                    <div>
                      <p className="text-xs font-semibold text-slate-400">
                        Đơn thuê #{item.id} • Mã công việc #{item.maCongViec}
                        {item.giaTien !== undefined ? ` • $${item.giaTien}` : ""}
                      </p>
                      <h3 className="mt-0.5 font-semibold text-slate-900">
                        {item.tenCongViec}
                      </h3>
                      <p className="mt-1 text-xs text-slate-500">
                        Ngày thuê: {new Date(item.ngayThue).toLocaleString("vi-VN")}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      {item.hoanThanh ? (
                        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700 border border-emerald-200">
                          <CheckCircle className="h-3.5 w-3.5" />
                          Đã hoàn thành
                        </span>
                      ) : (
                        <>
                          <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-700 border border-amber-200">
                            <Clock className="h-3.5 w-3.5" />
                            Đang thực hiện
                          </span>
                          <button
                            type="button"
                            onClick={() => handleCompleteJob(item.id)}
                            className="rounded-lg bg-emerald-600 px-2.5 py-1.5 text-xs font-semibold text-white hover:bg-emerald-500 cursor-pointer"
                          >
                            Hoàn thành
                          </button>
                        </>
                      )}

                      <button
                        type="button"
                        onClick={() => handleCancelHire(item.id)}
                        title="Hủy đơn thuê"
                        className="inline-flex items-center gap-1 rounded-lg border border-rose-200 bg-rose-50 px-2.5 py-1.5 text-xs font-semibold text-rose-700 hover:bg-rose-100 cursor-pointer"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                        <span>Hủy</span>
                      </button>

                      {item.maCongViec > 0 && (
                        <Link
                          href={`/jobs/${item.maCongViec}`}
                          className="rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                        >
                          Xem dịch vụ
                        </Link>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>
      </div>
    </main>
  );
}