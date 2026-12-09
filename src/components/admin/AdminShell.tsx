// src/components/admin/AdminShell.tsx
"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowLeft, Plus, Search, X } from "lucide-react";

type AdminShellProps = {
  title: string;
  subtitle: string;
  createLabel: string;
  keyword: string;
  onKeywordChange: (val: string) => void;
  onOpenCreate: () => void;
  feedback: { type: "success" | "error"; text: string } | null;
  children: ReactNode;
  modalTitle?: string;
  isModalOpen: boolean;
  onCloseModal: () => void;
  modalContent: ReactNode;
};

export function AdminShell({
  title,
  subtitle,
  createLabel,
  keyword,
  onKeywordChange,
  onOpenCreate,
  feedback,
  children,
  modalTitle,
  isModalOpen,
  onCloseModal,
  modalContent,
}: AdminShellProps) {
  return (
    <main className="mx-auto max-w-7xl px-4 py-8 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link href="/admin" className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-emerald-700">
          <ArrowLeft className="h-4 w-4" />
          <span>Về bảng điều khiển</span>
        </Link>
        <button
          type="button"
          onClick={onOpenCreate}
          className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-500 cursor-pointer"
        >
          <Plus className="h-4 w-4" />
          <span>{createLabel}</span>
        </button>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-5">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">{title}</h1>
            <p className="text-sm text-slate-500">{subtitle}</p>
          </div>
          <div className="relative w-full sm:w-72">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={keyword}
              onChange={(e) => onKeywordChange(e.target.value)}
              placeholder="Tìm kiếm..."
              className="w-full rounded-xl border border-slate-300 py-2 pl-9 pr-3 text-sm outline-none focus:border-emerald-600"
            />
          </div>
        </div>

        {feedback && (
          <div className={`rounded-xl px-4 py-3 text-sm font-medium ${feedback.type === "success" ? "border border-emerald-200 bg-emerald-50 text-emerald-800" : "border border-red-200 bg-red-50 text-red-700"}`}>
            {feedback.text}
          </div>
        )}

        {children}
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 overflow-y-auto">
          <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl space-y-4 my-8">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h2 className="text-lg font-bold text-slate-900">{modalTitle}</h2>
              <button type="button" onClick={onCloseModal} className="rounded-lg p-1 text-slate-500 hover:bg-slate-100 cursor-pointer">
                <X className="h-5 w-5" />
              </button>
            </div>
            {modalContent}
          </div>
        </div>
      )}
    </main>
  );
}