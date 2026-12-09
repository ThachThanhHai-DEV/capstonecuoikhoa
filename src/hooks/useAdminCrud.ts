// src/hooks/useAdminCrud.ts
"use client";

import { useState, useEffect, useCallback } from "react";
import { apiRequest } from "@/lib/api";
import { getAuthToken } from "@/lib/auth";

export function useAdminCrud<T extends { id: number }>(endpoint: string) {
  const [items, setItems] = useState<T[]>([]);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<{ type: "success" | "error"; text: string } | null>(null);

  const token = getAuthToken();

  const fetchList = useCallback(async () => {
    setLoading(true);
    try {
      const res = await apiRequest<T[]>(endpoint, { userToken: token });
      setItems(Array.isArray(res.content) ? res.content : []);
    } catch (err) {
      setFeedback({ type: "error", text: err instanceof Error ? err.message : "Lỗi tải dữ liệu." });
    } finally {
      setLoading(false);
    }
  }, [endpoint, token]);

  useEffect(() => {
    fetchList();
  }, [fetchList]);

  async function saveItem(payload: Record<string, unknown>, editId?: number) {
    setSaving(true);
    setFeedback(null);
    try {
      await apiRequest(editId ? `${endpoint}/${editId}` : endpoint, {
        method: editId ? "PUT" : "POST",
        userToken: token,
        body: payload,
      });
      setFeedback({ type: "success", text: editId ? `Đã cập nhật #${editId}.` : "Đã thêm mới thành công." });
      await fetchList();
      return true;
    } catch (err) {
      setFeedback({ type: "error", text: err instanceof Error ? err.message : "Thao tác thất bại." });
      return false;
    } finally {
      setSaving(false);
    }
  }

  async function deleteItem(id: number, label: string, useQueryId = false) {
    if (!window.confirm(`Xác nhận xóa "${label}" (#${id})?`)) return;
    setFeedback(null);
    try {
      const path = useQueryId ? `${endpoint}?id=${id}` : `${endpoint}/${id}`;
      await apiRequest(path, { method: "DELETE", userToken: token });
      setFeedback({ type: "success", text: `Đã xóa #${id}.` });
      await fetchList();
    } catch (err) {
      setFeedback({ type: "error", text: err instanceof Error ? err.message : "Xóa thất bại." });
    }
  }

  return { items, loading, saving, feedback, setFeedback, saveItem, deleteItem };
}