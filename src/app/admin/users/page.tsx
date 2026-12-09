"use client";

import { useState, type FormEvent } from "react";
import { Pencil, Trash2 } from "lucide-react";
import { useAdminCrud } from "@/hooks/useAdminCrud";
import { AdminShell } from "@/components/admin/AdminShell";
import type { ThongTinNguoiDung } from "@/types/fiverr";

export default function AdminUsersPage() {
  const { items: users, loading, saving, feedback, setFeedback, saveItem, deleteItem } =
    useAdminCrud<ThongTinNguoiDung>("/users");

  const [keyword, setKeyword] = useState("");
  const [editing, setEditing] = useState<ThongTinNguoiDung | null>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    phone: "",
    birthday: "2000-01-01",
    gender: true,
    role: "USER" as "USER" | "ADMIN",
  });

  function openModal(target?: ThongTinNguoiDung) {
    setFeedback(null);
    setEditing(target ?? null);
    setForm({
      name: target?.name ?? "",
      email: target?.email ?? "",
      password: "",
      phone: target?.phone ?? "",
      birthday: target?.birthday ?? "2000-01-01",
      gender: target?.gender ?? true,
      role: String(target?.role || "USER").toUpperCase() === "ADMIN" ? "ADMIN" : "USER",
    });
    setIsOpen(true);
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const payload: Record<string, unknown> = {
      id: editing ? Number(editing.id) : 0,
      name: form.name.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      birthday: form.birthday.trim(),
      gender: form.gender,
      role: form.role,
      skill: editing?.skill ?? [],
      certification: editing?.certification ?? [],
    };
    if (!editing || form.password.trim()) {
      payload.password = form.password.trim() || "123456";
    }

    const ok = await saveItem(payload, editing ? Number(editing.id) : undefined);
    if (ok) setIsOpen(false);
  }

  const filtered = users.filter((u) =>
    `${u.id} ${u.name} ${u.email} ${u.role || ""}`
      .toLowerCase()
      .includes(keyword.trim().toLowerCase())
  );

  return (
    <AdminShell
      title={`Quản lý người dùng (${filtered.length})`}
      subtitle="Quản lý tài khoản, phân quyền USER / ADMIN và thông tin người dùng."
      createLabel="Thêm người dùng"
      keyword={keyword}
      onKeywordChange={setKeyword}
      onOpenCreate={() => openModal()}
      feedback={feedback}
      isModalOpen={isOpen}
      onCloseModal={() => setIsOpen(false)}
      modalTitle={editing ? `Sửa người dùng #${editing.id}` : "Thêm người dùng mới"}
      modalContent={
        <form onSubmit={handleSubmit} className="space-y-3 text-sm">
          <input required placeholder="Họ tên *" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full rounded-xl border border-slate-300 px-3 py-2" />
          <input required type="email" placeholder="Email *" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="w-full rounded-xl border border-slate-300 px-3 py-2" />
          <input required={!editing} type="password" placeholder={editing ? "Mật khẩu mới (để trống nếu giữ nguyên)" : "Mật khẩu *"} value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} className="w-full rounded-xl border border-slate-300 px-3 py-2" />
          <div className="grid grid-cols-2 gap-3">
            <input placeholder="Số điện thoại" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="w-full rounded-xl border border-slate-300 px-3 py-2" />
            <select value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value === "ADMIN" ? "ADMIN" : "USER" })} className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2">
              <option value="USER">USER</option>
              <option value="ADMIN">ADMIN</option>
            </select>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <input placeholder="Ngày sinh" value={form.birthday} onChange={(e) => setForm({ ...form, birthday: e.target.value })} className="w-full rounded-xl border border-slate-300 px-3 py-2" />
            <select value={form.gender ? "true" : "false"} onChange={(e) => setForm({ ...form, gender: e.target.value === "true" })} className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2">
              <option value="true">Nam</option>
              <option value="false">Nữ</option>
            </select>
          </div>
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
          <table className="w-full min-w-[680px] text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-xs uppercase text-slate-500">
                <th className="py-3">ID</th>
                <th className="py-3">Họ tên</th>
                <th className="py-3">Email</th>
                <th className="py-3">Quyền</th>
                <th className="py-3 text-right">Thao tác</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map((item) => (
                <tr key={item.id}>
                  <td className="py-3 font-semibold">#{item.id}</td>
                  <td className="py-3 font-medium">{item.name}</td>
                  <td className="py-3 text-slate-600">{item.email}</td>
                  <td className="py-3">
                    <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${String(item.role || "").toUpperCase() === "ADMIN" ? "bg-emerald-50 text-emerald-700 border border-emerald-200" : "bg-slate-100 text-slate-700"}`}>
                      {item.role || "USER"}
                    </span>
                  </td>
                  <td className="py-3 text-right space-x-2">
                    <button type="button" onClick={() => openModal(item)} className="inline-flex items-center gap-1 rounded-lg border border-slate-300 px-2.5 py-1 text-xs font-semibold cursor-pointer"><Pencil className="h-3.5 w-3.5" />Sửa</button>
                    <button type="button" onClick={() => deleteItem(Number(item.id), item.name, true)} className="inline-flex items-center gap-1 rounded-lg bg-rose-50 px-2.5 py-1 text-xs font-semibold text-rose-700 cursor-pointer"><Trash2 className="h-3.5 w-3.5" />Xóa</button>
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