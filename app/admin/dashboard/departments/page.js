"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { supabase } from "../../../../lib/supabase";
import { BookOpen, Plus, Pencil, Trash2, Loader2, AlertCircle } from "lucide-react";

export default function AdminDepartmentsPage() {
  const [departments, setDepartments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchDepartments();
  }, []);

  async function fetchDepartments() {
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from("departments")
        .select("*")
        .order("id", { ascending: true });

      if (error) throw error;
      setDepartments(data || []);
    } catch (err) {
      console.error("Error fetching departments:", err);
      setError("ไม่สามารถดึงข้อมูลแผนกวิชาได้");
    } finally {
      setLoading(false);
    }
  }

  async function handleDelete(id) {
    if (!confirm("ต้องการลบแผนกวิชานี้ใช่หรือไม่?")) return;
    try {
      setDeletingId(id);
      const { error } = await supabase.from("departments").delete().eq("id", id);
      if (error) throw error;
      setDepartments((prev) => prev.filter((d) => d.id !== id));
    } catch (err) {
      console.error("Error deleting:", err);
      setError("ไม่สามารถลบแผนกวิชานี้ได้");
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
            <BookOpen className="h-6 w-6 text-amber-500" /> จัดการแผนกวิชา
          </h1>
          <p className="text-sm text-slate-500 mt-1">เพิ่ม แก้ไข หรือลบสาขาวิชาที่เปิดสอนในวิทยาลัย</p>
        </div>
        <Link
          href="/admin/dashboard/departments/new"
          className="inline-flex items-center gap-2 rounded-2xl bg-amber-500 hover:bg-amber-400 text-red-950 px-5 py-2.5 text-sm font-bold shadow transition"
        >
          <Plus className="h-4 w-4" /> เพิ่มแผนกใหม่
        </Link>
      </div>

      {/* Error */}
      {error && (
        <div className="flex items-center gap-2.5 rounded-2xl bg-red-500/10 border border-red-500/20 px-4 py-3 text-sm text-red-300">
          <AlertCircle className="h-4 w-4 shrink-0" />
          {error}
        </div>
      )}

      {/* List */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden">
        {loading ? (
          <div className="flex flex-col items-center justify-center py-24 gap-3 text-slate-400">
            <Loader2 className="h-8 w-8 animate-spin text-amber-500" />
            <span className="text-sm">กำลังโหลดข้อมูล...</span>
          </div>
        ) : departments.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-24 gap-3 text-slate-500">
            <BookOpen className="h-10 w-10 opacity-30" />
            <p className="text-sm">ยังไม่มีแผนกวิชาในระบบ</p>
            <Link
              href="/admin/dashboard/departments/new"
              className="mt-2 inline-flex items-center gap-1.5 text-amber-500 hover:text-amber-400 text-sm font-semibold transition"
            >
              <Plus className="h-4 w-4" /> เพิ่มแผนกแรก
            </Link>
          </div>
        ) : (
          <table className="w-full text-sm text-left">
            <thead>
              <tr className="border-b border-slate-800 text-xs text-slate-500 uppercase tracking-wider">
                <th className="px-6 py-4 font-semibold">ชื่อแผนกวิชา</th>
                <th className="px-6 py-4 font-semibold hidden md:table-cell">คำอธิบาย</th>
                <th className="px-6 py-4 font-semibold hidden lg:table-cell">ไอคอน</th>
                <th className="px-6 py-4 font-semibold text-right">จัดการ</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {departments.map((dept) => (
                <tr key={dept.id} className="hover:bg-slate-800/50 transition group">
                  <td className="px-6 py-4">
                    <p className="font-medium text-white group-hover:text-amber-400 transition">
                      {dept.name}
                    </p>
                  </td>
                  <td className="px-6 py-4 hidden md:table-cell text-slate-400 max-w-xs">
                    <p className="line-clamp-2 text-xs leading-relaxed">{dept.description}</p>
                  </td>
                  <td className="px-6 py-4 hidden lg:table-cell">
                    <span className="inline-flex rounded-xl bg-amber-500/10 border border-amber-500/20 px-3 py-1 text-xs font-mono text-amber-400">
                      {dept.icon}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <Link
                        href={`/admin/dashboard/departments/${dept.id}`}
                        className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white px-3 py-2 text-xs font-medium transition"
                      >
                        <Pencil className="h-3.5 w-3.5" /> แก้ไข
                      </Link>
                      <button
                        onClick={() => handleDelete(dept.id)}
                        disabled={deletingId === dept.id}
                        className="inline-flex items-center gap-1.5 rounded-xl border border-red-800/50 bg-red-900/20 hover:bg-red-900/40 text-red-400 hover:text-red-300 px-3 py-2 text-xs font-medium transition disabled:opacity-50"
                      >
                        {deletingId === dept.id ? (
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
