"use client";

import { useState, type FormEvent } from "react";
import { Pencil, Trash2 } from "lucide-react";
import { useAdminCrud } from "@/hooks/useAdminCrud";
import { AdminShell } from "@/components/admin/AdminShell";
import type { CongViecViewModel } from "@/types/fiverr";

export default function AdminJobsPage() {
  const { items: jobs, loading, saving, feedback, setFeedback, saveItem, deleteItem } =
    useAdminCrud<CongViecViewModel>("/cong-viec");

  const [keyword, setKeyword] = useState("");
  const [editing, setEditing] = useState<CongViecViewModel | null>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [form, setForm] = useState({ tenCongViec: "", giaTien: "20", maChiTietLoaiCongViec: "1", hinhAnh: "", moTaNgan: "", moTa: "" });

  function openModal(job?: CongViecViewModel) {
    setFeedback(null);
    setEditing(job ?? null);
    setForm({
      tenCongViec: job?.tenCongViec ?? "",
      giaTien: String(job?.giaTien ?? 20),
      maChiTietLoaiCongViec: String(job?.maChiTietLoaiCongViec ?? 1),
      hinhAnh: job?.hinhAnh ?? "",
      moTaNgan: job?.moTaNgan ?? "",
      moTa: job?.moTa ?? "",
    });
    setIsOpen(true);
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const ok = await saveItem(
      {
        id: editing?.id ?? 0,
        tenCongViec: form.tenCongViec.trim(),
        giaTien: Number(form.giaTien) || 0,
        danhGia: editing?.danhGia ?? 0,
        saoCongViec: editing?.saoCongViec ?? 5,
        nguoiTao: editing?.nguoiTao ?? 1,
        hinhAnh: form.hinhAnh.trim(),
        moTaNgan: form.moTaNgan.trim(),
        moTa: form.moTa.trim(),
        maChiTietLoaiCongViec: Number(form.maChiTietLoaiCongViec) || 1,
      },
      editing?.id
    );
    if (ok) setIsOpen(false);
  }

  const filtered = jobs.filter((j) =>
    `${j.id} ${j.tenCongViec}`.toLowerCase().includes(keyword.trim().toLowerCase())
  );

  return (
    <AdminShell
      title={`Quản lý công việc (${filtered.length})`}
      subtitle="Thêm, chỉnh sửa hoặc xóa dịch vụ trên hệ thống."
      createLabel="Thêm công việc"
      keyword={keyword}
      onKeywordChange={setKeyword}
      onOpenCreate={() => openModal()}
      feedback={feedback}
      isModalOpen={isOpen}
      onCloseModal={() => setIsOpen(false)}
      modalTitle={editing ? `Sửa công việc #${editing.id}` : "Thêm công việc mới"}
      modalContent={
        <form onSubmit={handleSubmit} className="space-y-3 text-sm">
          <input required placeholder="Tên công việc *" value={form.tenCongViec} onChange={(e) => setForm({ ...form, tenCongViec: e.target.value })} className="w-full rounded-xl border border-slate-300 px-3 py-2" />
          <div className="grid grid-cols-2 gap-3">
            <input type="number" placeholder="Giá ($)" value={form.giaTien} onChange={(e) => setForm({ ...form, giaTien: e.target.value })} className="w-full rounded-xl border border-slate-300 px-3 py-2" />
            <input type="number" placeholder="Mã loại CT" value={form.maChiTietLoaiCongViec} onChange={(e) => setForm({ ...form, maChiTietLoaiCongViec: e.target.value })} className="w-full rounded-xl border border-slate-300 px-3 py-2" />
          </div>
          <input placeholder="Link ảnh (https://...)" value={form.hinhAnh} onChange={(e) => setForm({ ...form, hinhAnh: e.target.value })} className="w-full rounded-xl border border-slate-300 px-3 py-2" />
          <input placeholder="Mô tả ngắn" value={form.moTaNgan} onChange={(e) => setForm({ ...form, moTaNgan: e.target.value })} className="w-full rounded-xl border border-slate-300 px-3 py-2" />
          <textarea rows={3} placeholder="Mô tả chi tiết" value={form.moTa} onChange={(e) => setForm({ ...form, moTa: e.target.value })} className="w-full rounded-xl border border-slate-300 px-3 py-2" />
          <div className="flex justify-end gap-2 pt-2">
            <button type="button" onClick={() => setIsOpen(false)} className="rounded-xl border border-slate-300 px-4 py-2 font-semibold cursor-pointer">Hủy</button>
            <button type="submit" disabled={saving} className="rounded-xl bg-emerald-600 px-5 py-2 font-semibold text-white cursor-pointer">{saving ? "Đang lưu..." : "Lưu"}</button>
          </div>
        </form>
      }
    >
      {loading ? (
        <div className="h-32 animate-pulse rounded-xl bg-slate-100" />
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-xs uppercase text-slate-500">
                <th className="py-3">ID</th>
                <th className="py-3">Tên công việc</th>
                <th className="py-3">Giá</th>
                <th className="py-3 text-right">Thao tác</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map((job) => (
                <tr key={job.id}>
                  <td className="py-3 font-semibold">#{job.id}</td>
                  <td className="py-3 font-medium">{job.tenCongViec}</td>
                  <td className="py-3 font-bold text-emerald-700">${job.giaTien}</td>
                  <td className="py-3 text-right space-x-2">
                    <button type="button" onClick={() => openModal(job)} className="inline-flex items-center gap-1 rounded-lg border border-slate-300 px-2.5 py-1 text-xs font-semibold cursor-pointer"><Pencil className="h-3.5 w-3.5" />Sửa</button>
                    <button type="button" onClick={() => deleteItem(job.id, job.tenCongViec)} className="inline-flex items-center gap-1 rounded-lg bg-rose-50 px-2.5 py-1 text-xs font-semibold text-rose-700 cursor-pointer"><Trash2 className="h-3.5 w-3.5" />Xóa</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </AdminShell>
  );
}