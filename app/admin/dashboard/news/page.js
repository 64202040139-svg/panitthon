"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { supabase } from "../../../../lib/supabase";
import {
  FileText,
  Plus,
  Pencil,
  Trash2,
  Loader2,
  AlertCircle,
  Calendar,
  Tag,
} from "lucide-react";

export default function AdminNewsPage() {
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchNews();
  }, []);

  async function fetchNews() {
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from("news")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) throw error;
      setNews(data || []);
    } catch (err) {
      console.error("Error fetching news:", err);
      setError("ไม่สามารถดึงข้อมูลข่าวสารได้");
    } finally {
      setLoading(false);
    }
  }

  async function handleDelete(id) {
    if (!confirm("ต้องการลบข่าวนี้ใช่หรือไม่? การกระทำนี้ไม่สามารถยกเลิกได้")) return;
    try {
      setDeletingId(id);
      const { error } = await supabase.from("news").delete().eq("id", id);
      if (error) throw error;
      setNews((prev) => prev.filter((n) => n.id !== id));
    } catch (err) {
      console.error("Error deleting news:", err);
      setError("ไม่สามารถลบข่าวนี้ได้ กรุณาลองใหม่อีกครั้ง");
    } finally {
      setDeletingId(null);
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-extrabold text-white flex items-center gap-2">
            <FileText className="h-6 w-6 text-amber-500" /> จัดการข่าวประชาสัมพันธ์
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            เพิ่ม แก้ไข หรือลบข่าวสารที่แสดงบนเว็บไซต์
          </p>
        </div>
        <Link
          href="/admin/dashboard/news/new"
          className="inline-flex items-center gap-2 rounded-2xl bg-amber-500 hover:bg-amber-400 text-red-950 px-5 py-2.5 text-sm font-bold shadow transition"
        >
          <Plus className="h-4 w-4" /> เพิ่มข่าวใหม่
        </Link>
      </div>

      {/* Error */}
      {error && (
        <div className="flex items-center gap-2.5 rounded-2xl bg-red-500/10 border border-red-500/20 px-4 py-3 text-sm text-red-300">
          <AlertCircle className="h-4 w-4 shrink-0" />
          {error}
        </div>
      )}

      {/* Table */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden">
        {loading ? (
          <div className="flex flex-col items-center justify-center py-24 gap-3 text-slate-400">
            <Loader2 className="h-8 w-8 animate-spin text-amber-500" />
            <span className="text-sm">กำลังโหลดข้อมูล...</span>
          </div>
        ) : news.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-24 gap-3 text-slate-500">
            <FileText className="h-10 w-10 opacity-30" />
            <p className="text-sm">ยังไม่มีข่าวประชาสัมพันธ์ในระบบ</p>
            <Link
              href="/admin/dashboard/news/new"
              className="mt-2 inline-flex items-center gap-1.5 text-amber-500 hover:text-amber-400 text-sm font-semibold transition"
            >
              <Plus className="h-4 w-4" /> เพิ่มข่าวแรก
            </Link>
          </div>
        ) : (
          <table className="w-full text-sm text-left">
            <thead>
              <tr className="border-b border-slate-800 text-xs text-slate-500 uppercase tracking-wider">
                <th className="px-6 py-4 font-semibold">หัวข้อข่าว</th>
                <th className="px-6 py-4 font-semibold hidden md:table-cell">หมวดหมู่</th>
                <th className="px-6 py-4 font-semibold hidden lg:table-cell">วันที่เพิ่ม</th>
                <th className="px-6 py-4 font-semibold text-right">จัดการ</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {news.map((article) => (
                <tr
                  key={article.id}
                  className="hover:bg-slate-800/50 transition group"
                >
                  <td className="px-6 py-4">
                    <div className="flex items-start gap-3">
                      {article.image_url ? (
                        <img
                          src={article.image_url}
                          alt=""
                          className="w-12 h-12 rounded-xl object-cover shrink-0 border border-slate-700"
                        />
                      ) : (
                        <div className="w-12 h-12 rounded-xl bg-slate-800 border border-slate-700 flex items-center justify-center shrink-0">
                          <FileText className="h-5 w-5 text-slate-600" />
                        </div>
                      )}
                      <p className="font-medium text-white leading-snug line-clamp-2 group-hover:text-amber-400 transition">
                        {article.title}
                      </p>
                    </div>
                  </td>
                  <td className="px-6 py-4 hidden md:table-cell">
                    <span className="inline-flex items-center gap-1 rounded-full bg-red-700/20 px-3 py-1 text-xs font-semibold text-red-300">
                      <Tag className="h-3 w-3" />
                      {article.category}
                    </span>
                  </td>
                  <td className="px-6 py-4 hidden lg:table-cell text-slate-400">
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="h-3.5 w-3.5" />
                      {new Date(article.created_at).toLocaleDateString("th-TH", {
                        day: "numeric",
                        month: "short",
                        year: "numeric",
                      })}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <Link
                        href={`/admin/dashboard/news/${article.id}`}
                        className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white px-3 py-2 text-xs font-medium transition"
                      >
                        <Pencil className="h-3.5 w-3.5" /> แก้ไข
                      </Link>
                      <button
                        onClick={() => handleDelete(article.id)}
                        disabled={deletingId === article.id}
                        className="inline-flex items-center gap-1.5 rounded-xl border border-red-800/50 bg-red-900/20 hover:bg-red-900/40 text-red-400 hover:text-red-300 px-3 py-2 text-xs font-medium transition disabled:opacity-50"
                      >
                        {deletingId === article.id ? (
                          <Loader2 className="h-3.5 w-3.5 animate-spin" />
                        ) : (
                          <Trash2 className="h-3.5 w-3.5" />
                        )}
                        ลบ
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
