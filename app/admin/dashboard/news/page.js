"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { supabase } from "../../../../lib/supabase";
import {
  Newspaper,
  Plus,
  Search,
  Edit2,
  Trash2,
  ExternalLink,
  Calendar,
  Tag,
  AlertTriangle,
} from "lucide-react";

export default function AdminNewsPage() {
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [deleteId, setDeleteId] = useState(null);
  const [deleting, setDeleting] = useState(false);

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
    } finally {
      setLoading(false);
    }
  }

  async function handleDelete(id) {
    try {
      setDeleting(true);
      const { error } = await supabase.from("news").delete().eq("id", id);
      if (error) throw error;
      setNews(news.filter((item) => item.id !== id));
      setDeleteId(null);
    } catch (err) {
      console.error("Error deleting news:", err);
      alert("ไม่สามารถลบข่าวได้ กรุณาลองใหม่อีกครั้ง");
    } finally {
      setDeleting(false);
    }
  }

  const filteredNews = news.filter((item) =>
    item.title.toLowerCase().includes(search.toLowerCase()) ||
    item.category.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-white flex items-center gap-2">
            <Newspaper className="h-6 w-6 text-amber-500" /> จัดการข่าวสารประชาสัมพันธ์
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            เพิ่ม แก้ไข และลบข่าวสารประชาสัมพันธ์ของวิทยาลัย
          </p>
        </div>
        <Link
          href="/admin/dashboard/news/new"
          className="inline-flex items-center gap-2 rounded-2xl bg-amber-500 hover:bg-amber-400 text-red-950 px-5 py-3 text-sm font-bold shadow transition"
        >
          <Plus className="h-4 w-4" /> เพิ่มข่าวใหม่
        </Link>
      </div>

      {/* Search Bar */}
      <div className="relative group">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-500 group-focus-within:text-amber-500 transition" />
        <input
          type="text"
          placeholder="ค้นหาหัวข้อข่าว หรือหมวดหมู่..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full pl-12 pr-4 py-3 rounded-2xl border border-slate-800 bg-slate-900 text-sm text-white placeholder-slate-600 outline-none focus:border-amber-500/60 focus:ring-2 focus:ring-amber-500/20 transition"
        />
      </div>

      {/* News Table/List */}
      <div className="rounded-3xl border border-slate-800 bg-slate-900 overflow-hidden">
        {loading ? (
          <div className="py-20 text-center text-slate-500 text-sm">
            กำลังโหลดข้อมูลข่าวสาร...
          </div>
        ) : filteredNews.length === 0 ? (
          <div className="py-20 text-center text-slate-500 text-sm">
            ไม่พบข้อมูลข่าวสาร
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="border-b border-slate-800 text-xs font-semibold text-slate-400 uppercase tracking-wider bg-slate-900/50">
                  <th className="px-6 py-4">หัวข้อข่าว</th>
                  <th className="px-6 py-4">หมวดหมู่</th>
                  <th className="px-6 py-4">วันที่เขียน</th>
                  <th className="px-6 py-4 text-right">จัดการ</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800">
                {filteredNews.map((item) => (
                  <tr key={item.id} className="hover:bg-slate-800/20 transition text-sm">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3 max-w-md">
                        {item.image_url ? (
                          <img
                            src={item.image_url}
                            alt=""
                            className="h-10 w-16 object-cover rounded-lg bg-slate-800 shrink-0"
                          />
                        ) : (
                          <div className="h-10 w-16 bg-slate-800 rounded-lg flex items-center justify-center text-slate-600 shrink-0">
                            <Newspaper className="h-5 w-5" />
                          </div>
                        )}
                        <span className="font-medium text-slate-200 truncate" title={item.title}>
                          {item.title}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="inline-flex items-center gap-1 rounded-full bg-amber-500/10 px-2.5 py-1 text-xs font-medium text-amber-400">
                        <Tag className="h-3 w-3" /> {item.category}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-slate-400">
                      <div className="flex items-center gap-1.5 text-xs">
                        <Calendar className="h-3.5 w-3.5" />
                        {new Date(item.created_at).toLocaleDateString("th-TH")}
                      </div>
                    </td>
                    <td className="px-6 py-4 text-right whitespace-nowrap">
                      <div className="flex items-center justify-end gap-2">
                        <Link
                          href={`/news/${item.id}`}
                          target="_blank"
                          className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-xl transition"
                          title="ดูหน้าเว็บจริง"
                        >
                          <ExternalLink className="h-4 w-4" />
                        </Link>
                        <Link
                          href={`/admin/dashboard/news/${item.id}`}
                          className="p-2 text-slate-400 hover:text-amber-400 hover:bg-slate-800 rounded-xl transition"
                          title="แก้ไข"
                        >
                          <Edit2 className="h-4 w-4" />
                        </Link>
                        <button
                          onClick={() => setDeleteId(item.id)}
                          className="p-2 text-slate-400 hover:text-red-400 hover:bg-slate-800 rounded-xl transition"
                          title="ลบ"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Delete Confirmation Modal */}
      {deleteId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in">
          <div className="w-full max-w-md rounded-3xl border border-slate-800 bg-slate-900 p-6 shadow-2xl space-y-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-red-500/10 text-red-500">
              <AlertTriangle className="h-6 w-6" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white">ยืนยันการลบข่าวสาร?</h3>
              <p className="text-sm text-slate-400 mt-1">
                การดำเนินการนี้จะไม่สามารถย้อนกลับได้ ข้อมูลข่าวสารและไฟล์แนบจะถูกลบถาวร
              </p>
            </div>
            <div className="flex items-center gap-3 pt-2">
              <button
                onClick={() => setDeleteId(null)}
                disabled={deleting}
                className="flex-1 rounded-2xl border border-slate-800 bg-transparent py-3 text-sm font-semibold text-slate-300 hover:bg-slate-800 transition disabled:opacity-50"
              >
                ยกเลิก
              </button>
              <button
                onClick={() => handleDelete(deleteId)}
                disabled={deleting}
                className="flex-1 rounded-2xl bg-red-600 py-3 text-sm font-semibold text-white hover:bg-red-500 transition disabled:opacity-50"
              >
                {deleting ? "กำลังลบ..." : "ยืนยันการลบ"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
