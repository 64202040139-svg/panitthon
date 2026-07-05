"use client";

import { useEffect, useState, use } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "../../../../../lib/supabase";
import { BookOpen, ArrowLeft, Save, Loader2, AlertCircle } from "lucide-react";
import Link from "next/link";

export default function AdminEditDepartmentPage({ params }) {
  const router = useRouter();
  const { id } = use(params);

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [icon, setIcon] = useState("BookOpen");

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const icons = ["BookOpen", "Calculator", "Megaphone", "Laptop", "Briefcase"];

  useEffect(() => {
    async function fetchDepartment() {
      try {
        setLoading(true);
        const { data, error } = await supabase
          .from("departments")
          .select("*")
          .eq("id", id)
          .single();

        if (error) throw error;
        if (data) {
          setName(data.name || "");
          setDescription(data.description || "");
          setIcon(data.icon || "BookOpen");
        }
      } catch (err) {
        console.error("Error fetching department:", err);
        setError("ไม่สามารถดึงข้อมูลแผนกวิชานี้ได้");
      } finally {
        setLoading(false);
      }
    }
    fetchDepartment();
  }, [id]);

  async function handleSubmit(e) {
    e.preventDefault();
    setSaving(true);
    setError("");

    try {
      const { error } = await supabase
        .from("departments")
        .update({
          name,
          description,
          icon,
        })
        .eq("id", id);

      if (error) throw error;
      router.push("/admin/dashboard/departments");
    } catch (err) {
      console.error(err);
      setError("ไม่สามารถอัปเดตข้อมูลแผนกวิชาได้ กรุณาลองใหม่อีกครั้ง");
      setSaving(false);
    }
  }

  if (loading) {
    return (
      <div className="min-h-[50vh] flex items-center justify-center">
        <div className="flex flex-col items-center gap-3 text-slate-400">
          <Loader2 className="h-8 w-8 animate-spin text-amber-500" />
          <span className="text-sm">กำลังโหลดข้อมูลแผนกวิชา...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      {/* Back Link */}
      <Link
        href="/admin/dashboard/departments"
        className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-amber-500 hover:text-amber-400 transition"
      >
        <ArrowLeft className="h-4 w-4" /> กลับหน้ารวมแผนกวิชา
      </Link>

      {/* Header */}
      <div>
        <h1 className="text-2xl font-extrabold text-white flex items-center gap-2">
          <BookOpen className="h-6 w-6 text-amber-500" /> แก้ไขข้อมูลแผนกวิชา
        </h1>
        <p className="text-sm text-slate-500 mt-1">
          แก้ไขรายละเอียดหลักสูตร/สาขาวิชาชีพที่เปิดสอนในวิทยาลัย
        </p>
      </div>

      {/* Error Info */}
      {error && (
        <div className="flex items-center gap-2.5 rounded-2xl bg-red-500/10 border border-red-500/20 px-4 py-3 text-sm text-red-300">
          <AlertCircle className="h-4 w-4 shrink-0" />
          {error}
        </div>
      )}

      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-6 bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8">
        <div className="grid gap-6 sm:grid-cols-2">
          <div>
            <label className="block text-xs font-semibold text-slate-400 mb-2 uppercase tracking-wider">
              ชื่อแผนกวิชา *
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="เช่น แผนกวิชาเทคโนโลยีธุรกิจดิจิทัล"
              className="w-full rounded-2xl border border-slate-800 bg-slate-950 px-4 py-3 text-sm text-white outline-none focus:border-amber-500/60 focus:ring-2 focus:ring-amber-500/20 transition"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-400 mb-2 uppercase tracking-wider">
              ไอคอนแสดงแทนแผนกวิชา *
            </label>
            <select
              value={icon}
              onChange={(e) => setIcon(e.target.value)}
              className="w-full rounded-2xl border border-slate-800 bg-slate-950 px-4 py-3 text-sm text-white outline-none focus:border-amber-500/60 focus:ring-2 focus:ring-amber-500/20 transition cursor-pointer"
            >
              {icons.map((ic) => (
                <option key={ic} value={ic} className="bg-slate-900">
                  {ic}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-400 mb-2 uppercase tracking-wider">
            คำอธิบายแผนกวิชา *
          </label>
          <textarea
            required
            rows={6}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="กรอกรายละเอียดโดยย่อเกี่ยวกับแผนกวิชา สาขาวิชา หรือโอกาสในวิชาชีพ..."
            className="w-full rounded-2xl border border-slate-800 bg-slate-950 px-4 py-3 text-sm text-white outline-none focus:border-amber-500/60 focus:ring-2 focus:ring-amber-500/20 transition resize-none leading-relaxed"
          />
        </div>

        {/* Buttons */}
        <div className="flex items-center justify-end gap-3 pt-2 border-t border-slate-800">
          <Link
            href="/admin/dashboard/departments"
            className="rounded-2xl border border-slate-800 bg-transparent px-6 py-3.5 text-sm font-semibold text-slate-400 hover:text-white hover:bg-slate-800 transition"
          >
            ยกเลิก
          </Link>
          <button
            type="submit"
            disabled={saving}
            className="flex items-center gap-2 rounded-2xl bg-amber-500 hover:bg-amber-400 text-red-950 px-6 py-3.5 text-sm font-bold shadow transition disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {saving ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Save className="h-4 w-4" />
            )}
            {saving ? "กำลังอัปเดต..." : "อัปเดตข้อมูลแผนกวิชา"}
          </button>
        </div>
      </form>
    </div>
  );
}
