"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { supabase } from "../../../../lib/supabase";
import {
  Newspaper,
  Users,
  BookOpen,
  Plus,
  TrendingUp,
  Clock,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";

function StatCard({ icon: Icon, label, value, color, href }) {
  return (
    <Link
      href={href}
      className="flex items-center gap-4 rounded-3xl border border-slate-800 bg-slate-900 p-6 transition hover:border-slate-700 hover:bg-slate-800/50 group"
    >
      <div className={`flex h-12 w-12 items-center justify-center rounded-2xl ${color}`}>
        <Icon className="h-6 w-6" />
      </div>
      <div className="flex-1">
        <p className="text-xs text-slate-500 font-medium">{label}</p>
        <p className="text-2xl font-extrabold text-white mt-0.5">{value}</p>
      </div>
      <ArrowRight className="h-4 w-4 text-slate-600 group-hover:text-slate-400 transition" />
    </Link>
  );
}

export default function AdminDashboardPage() {
  const [stats, setStats] = useState({ news: 0, staff: 0, departments: 0 });
  const [recentNews, setRecentNews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchStats() {
      try {
        const [newsRes, staffRes, deptRes, recentRes] = await Promise.all([
          supabase.from("news").select("id", { count: "exact", head: true }),
          supabase.from("staff").select("id", { count: "exact", head: true }),
          supabase.from("departments").select("id", { count: "exact", head: true }),
          supabase
            .from("news")
            .select("id, title, category, created_at")
            .order("created_at", { ascending: false })
            .limit(5),
        ]);

        setStats({
          news: newsRes.count || 0,
          staff: staffRes.count || 0,
          departments: deptRes.count || 0,
        });
        if (recentRes.data) setRecentNews(recentRes.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    fetchStats();
  }, []);

  const quickActions = [
    { label: "เพิ่มข่าวใหม่", href: "/admin/dashboard/news/new", icon: Newspaper, color: "bg-blue-500/10 text-blue-400 border-blue-500/20 hover:bg-blue-500/20" },
    { label: "เพิ่มบุคลากร", href: "/admin/dashboard/staff/new", icon: Users, color: "bg-green-500/10 text-green-400 border-green-500/20 hover:bg-green-500/20" },
    { label: "เพิ่มแผนกวิชา", href: "/admin/dashboard/departments/new", icon: BookOpen, color: "bg-purple-500/10 text-purple-400 border-purple-500/20 hover:bg-purple-500/20" },
  ];

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      {/* Page Title */}
      <div>
        <h1 className="text-2xl font-extrabold text-white sm:text-3xl">ภาพรวมระบบ</h1>
        <p className="mt-1 text-sm text-slate-500">
          {new Date().toLocaleDateString("th-TH", {
            weekday: "long",
            year: "numeric",
            month: "long",
            day: "numeric",
          })}
        </p>
      </div>

      {/* Stats */}
      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard
          icon={Newspaper}
          label="ข่าวทั้งหมด"
          value={loading ? "—" : stats.news}
          color="bg-blue-500/10 text-blue-400"
          href="/admin/dashboard/news"
        />
        <StatCard
          icon={Users}
          label="บุคลากร"
          value={loading ? "—" : stats.staff}
          color="bg-green-500/10 text-green-400"
          href="/admin/dashboard/staff"
        />
        <StatCard
          icon={BookOpen}
          label="แผนกวิชา"
          value={loading ? "—" : stats.departments}
          color="bg-purple-500/10 text-purple-400"
          href="/admin/dashboard/departments"
        />
      </div>

      {/* Quick Actions */}
      <div>
        <h2 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-4">
          เพิ่มข้อมูลด่วน
        </h2>
        <div className="grid gap-3 sm:grid-cols-3">
          {quickActions.map((a) => (
            <Link
              key={a.href}
              href={a.href}
              className={`flex items-center gap-3 rounded-2xl border px-5 py-4 text-sm font-semibold transition ${a.color}`}
            >
              <Plus className="h-4 w-4" />
              <a.icon className="h-4 w-4" />
              {a.label}
            </Link>
          ))}
        </div>
      </div>

      {/* Recent News */}
      <div className="rounded-3xl border border-slate-800 bg-slate-900 overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800">
          <h2 className="text-sm font-semibold text-white flex items-center gap-2">
            <Clock className="h-4 w-4 text-amber-400" /> ข่าวล่าสุดในระบบ
          </h2>
          <Link
            href="/admin/dashboard/news"
            className="text-xs text-amber-400 hover:text-amber-300 transition font-medium"
          >
            ดูทั้งหมด →
          </Link>
        </div>

        {loading ? (
          <div className="py-12 text-center text-slate-600 text-sm">กำลังโหลด...</div>
        ) : recentNews.length === 0 ? (
          <div className="py-12 text-center text-slate-600 text-sm">ยังไม่มีข่าวในระบบ</div>
        ) : (
          <ul className="divide-y divide-slate-800">
            {recentNews.map((item) => (
              <li key={item.id} className="flex items-center justify-between px-6 py-4 hover:bg-slate-800/40 transition">
                <div className="flex items-center gap-3 min-w-0">
                  <CheckCircle2 className="h-4 w-4 text-green-500 shrink-0" />
                  <div className="min-w-0">
                    <p className="text-sm text-slate-200 font-medium truncate">{item.title}</p>
                    <span className="text-[11px] text-slate-600">
                      {new Date(item.created_at).toLocaleDateString("th-TH")} ·{" "}
                      <span className="text-amber-500">{item.category}</span>
                    </span>
                  </div>
                </div>
                <Link
                  href={`/admin/dashboard/news/${item.id}`}
                  className="ml-4 shrink-0 text-xs text-slate-500 hover:text-amber-400 transition"
                >
                  แก้ไข
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Tips */}
      <div className="rounded-3xl border border-amber-500/10 bg-amber-500/5 px-6 py-5 flex gap-3">
        <TrendingUp className="h-5 w-5 text-amber-400 shrink-0 mt-0.5" />
        <div>
          <p className="text-sm font-semibold text-amber-300">เคล็ดลับการใช้งาน</p>
          <p className="text-xs text-amber-200/60 mt-1 leading-relaxed">
            อัปโหลดรูปภาพข่าวที่ Supabase Storage bucket <strong className="text-amber-300">news-images</strong> แล้ว copy URL มาวางในฟอร์มเพิ่มข่าว เพื่อแสดงรูปในหน้าเว็บ
          </p>
        </div>
      </div>
    </div>
  );
}
