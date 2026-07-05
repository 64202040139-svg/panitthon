"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { supabase } from "../../../../../lib/supabase";
import { FileText, ArrowLeft, Save, Loader2, AlertCircle, Upload } from "lucide-react";

const CATEGORIES = ["ประชาสัมพันธ์", "กิจกรรม", "จัดซื้อจัดจ้าง", "ความสำเร็จ", "ประกาศ"];

export default function AdminNewNewsPage() {
  const router = useRouter();

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [category, setCategory] = useState("ประชาสัมพันธ์");
  const [imageUrl, setImageUrl] = useState("");
  const [fileUrl, setFileUrl] = useState("");

  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    setSaving(true);
    setError("");

    try {
      const { error } = await supabase.from("news").insert([
        {
          title,
          content,
          category,
          image_url: imageUrl || null,
          file_url: fileUrl || null,
        },
      ]);

      if (error) throw error;
      router.push("/admin/dashboard/news");
    } catch (err) {
      console.error(err);
      setError("ไม่สามารถเพิ่มข่าวได้ กรุณาลองใหม่อีกครั้ง");
      setSaving(false);
    }
  }

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      {/* Back */}
      <Link
        href="/admin/dashboard/news"
        className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-amber-500 hover:text-amber-400 transition"
      >
        <ArrowLeft className="h-4 w-4" /> กลับหน้ารายการข่าว
      </Link>

      {/* Header */}
      <div>
        <h1 className="text-2xl font-extrabold text-white flex items-center gap-2">
          <FileText className="h-6 w-6 text-amber-500" /> เพิ่มข่าวประชาสัมพันธ์ใหม่
        </h1>
        <p className="text-sm text-slate-500 mt-1">กรอกข้อมูลข่าวสารที่ต้องการเผยแพร่บนเว็บไซต์</p>
      </div>

      {/* Error */}
      {error && (
        <div className="flex items-center gap-2.5 rounded-2xl bg-red-500/10 border border-red-500/20 px-4 py-3 text-sm text-red-300">
          <AlertCircle className="h-4 w-4 shrink-0" />
          {error}
        </div>
      )}

      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-6 bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8">
        {/* Title & Category */}
        <div className="grid gap-6 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label className="block text-xs font-semibold text-slate-400 mb-2 uppercase tracking-wider">
              หัวข้อข่าว *
            </label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="เช่น เปิดรับสมัครนักเรียนใหม่ ปีการศึกษา 2568"
              className="w-full rounded-2xl border border-slate-800 bg-slate-950 px-4 py-3 text-sm text-white outline-none focus:border-amber-500/60 focus:ring-2 focus:ring-amber-500/20 transition"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-400 mb-2 uppercase tracking-wider">
              หมวดหมู่ *
            </label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full rounded-2xl border border-slate-800 bg-slate-950 px-4 py-3 text-sm text-white outline-none focus:border-amber-500/60 focus:ring-2 focus:ring-amber-500/20 transition cursor-pointer"
            >
              {CATEGORIES.map((cat) => (
                <option key={cat} value={cat} className="bg-slate-900">
                  {cat}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-400 mb-2 uppercase tracking-wider">
              URL รูปภาพ (ถ้ามี)
            </label>
            <input
              type="url"
              value={imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
              placeholder="https://..."
              className="w-full rounded-2xl border border-slate-800 bg-slate-950 px-4 py-3 text-sm text-white outline-none focus:border-amber-500/60 focus:ring-2 focus:ring-amber-500/20 transition"
            />
          </div>
        </div>

        {/* Content */}
        <div>
          <label className="block text-xs font-semibold text-slate-400 mb-2 uppercase tracking-wider">
            เนื้อหาข่าว *
          </label>
          <textarea
            required
            rows={10}
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="กรอกเนื้อหาข่าวประชาสัมพันธ์..."
            className="w-full rounded-2xl border border-slate-800 bg-slate-950 px-4 py-3 text-sm text-white outline-none focus:border-amber-500/60 focus:ring-2 focus:ring-amber-500/20 transition resize-none leading-relaxed"
          />
        </div>

        {/* File URL */}
        <div>
          <label className="block text-xs font-semibold text-slate-400 mb-2 uppercase tracking-wider">
            URL ไฟล์แนบ PDF (ถ้ามี)
          </label>
          <input
            type="url"
            value={fileUrl}
            onChange={(e) => setFileUrl(e.target.value)}
            placeholder="https://... (ลิงก์ไฟล์ PDF)"
            className="w-full rounded-2xl border border-slate-800 bg-slate-950 px-4 py-3 text-sm text-white outline-none focus:border-amber-500/60 focus:ring-2 focus:ring-amber-500/20 transition"
          />
        </div>

        {/* Buttons */}
        <div className="flex items-center justify-end gap-3 pt-2 border-t border-slate-800">
          <Link
            href="/admin/dashboard/news"
            className="rounded-2xl border border-slate-800 bg-transparent px-6 py-3.5 text-sm font-semibold text-slate-400 hover:text-white hover:bg-slate-800 transition"
          >
            ยกเลิก
          </Link>
          <button
            type="submit"
            disabled={saving}
            className="flex items-center gap-2 rounded-2xl bg-amber-500 hover:bg-amber-400 text-red-950 px-6 py-3.5 text-sm font-bold shadow transition disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
            {saving ? "กำลังบันทึก..." : "เพิ่มข่าวใหม่"}
          </button>
        </div>
      </form>
    </div>
  );
}
