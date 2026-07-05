"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { supabase } from "../../../lib/supabase";
import {
  LayoutDashboard,
  FileText,
  BookOpen,
  Users,
  LogOut,
  Plus,
  TrendingUp,
  Loader2,
} from "lucide-react";

export default function AdminDashboardPage() {
  const router = useRouter();
  const [counts, setCounts] = useState({ news: 0, departments: 0, staff: 0 });
  const [loading, setLoading] = useState(true);
  const [userEmail, setUserEmail] = useState("");

  useEffect(() => {
    async function init() {
      // Check auth
      const { data: { session } } = await supabase.auth.getSession();
      if (session?.user?.email) setUserEmail(session.user.email);

      // Fetch counts
      try {
        const [newsRes, deptRes, staffRes] = await Promise.all([
          supabase.from("news").select("id", { count: "exact", head: true }),
          supabase.from("departments").select("id", { count: "exact", head: true }),
          supabase.from("staff").select("id", { count: "exact", head: true }),
        ]);
        setCounts({
          news: newsRes.count || 0,
          departments: deptRes.count || 0,
          staff: staffRes.count || 0,
        });
      } catch (err) {
        console.error("Error fetching counts:", err);
      } finally {
        setLoading(false);
      }
    }
    init();
  }, []);

  async function handleLogout() {
    await supabase.auth.signOut();
    router.push("/admin/login");
  }

  const stats = [
    {
      label: "ข่าวประชาสัมพันธ์",
      count: counts.news,
      icon: FileText,
      href: "/admin/dashboard/news",
      addHref: "/admin/dashboard/news/new",
      color: "text-red-400",
      bg: "bg-red-500/10 border-red-500/20",
    },
    {
      label: "แผนกวิชา",
      count: counts.departments,
      icon: BookOpen,
      href: "/admin/dashboard/departments",
      addHref: "/admin/dashboard/departments/new",
      color: "text-amber-400",
      bg: "bg-amber-500/10 border-amber-500/20",
    },
    {
      label: "บุคลากร",
      count: counts.staff,
      icon: Users,
      href: "/admin/dashboard/staff",
      addHref: "/admin/dashboard/staff/new",
      color: "text-blue-400",
      bg: "bg-blue-500/10 border-blue-500/20",
    },
  ];

  const quickLinks = [
    { label: "จัดการข่าวสาร", icon: FileText, href: "/admin/dashboard/news" },
    { label: "จัดการแผนกวิชา", icon: BookOpen, href: "/admin/dashboard/departments" },
    { label: "จัดการบุคลากร", icon: Users, href: "/admin/dashboard/staff" },
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      {/* Top Bar */}
      <header className="sticky top-0 z-40 bg-slate-900/95 border-b border-slate-800 backdrop-blur-md">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="rounded-2xl bg-amber-500 p-2 text-red-950">
                <LayoutDashboard className="h-5 w-5" />
              </div>
              <div>
                <span className="block text-sm font-bold text-white">แผงควบคุม Admin</span>
                {userEmail && (
                  <span className="block text-xs text-slate-500">{userEmail}</span>
                )}
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Link
                href="/"
                className="text-xs text-slate-400 hover:text-amber-400 transition font-medium"
              >
                ดูหน้าเว็บ ↗
              </Link>
              <button
                onClick={handleLogout}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-800 hover:bg-red-900/30 hover:border-red-800 hover:text-red-400 text-slate-400 px-3 py-2 text-xs font-medium transition"
              >
                <LogOut className="h-3.5 w-3.5" /> ออกจากระบบ
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 space-y-10">
        {/* Welcome */}
        <div>
          <h1 className="text-3xl font-extrabold text-white flex items-center gap-2">
            <TrendingUp className="h-7 w-7 text-amber-500" /> ภาพรวมระบบ
          </h1>
          <p className="text-slate-400 text-sm mt-1">
            จัดการข้อมูลข่าว แผนกวิชา และบุคลากรของวิทยาลัยพณิชยการธนบุรี
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid gap-6 sm:grid-cols-3">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className={`rounded-3xl border ${stat.bg} p-6 flex items-center justify-between`}
            >
              <div>
                <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                  {stat.label}
                </p>
                <p className={`text-4xl font-extrabold ${stat.color}`}>
                  {loading ? <Loader2 className="h-8 w-8 animate-spin" /> : stat.count}
                </p>
                <div className="flex items-center gap-3 mt-3">
                  <Link
                    href={stat.href}
                    className="text-xs font-semibold text-slate-400 hover:text-white transition"
                  >
                    ดูทั้งหมด →
                  </Link>
                  <Link
                    href={stat.addHref}
                    className={`inline-flex items-center gap-1 text-xs font-semibold ${stat.color} hover:opacity-80 transition`}
                  >
                    <Plus className="h-3 w-3" /> เพิ่มใหม่
                  </Link>
                </div>
              </div>
              <div className={`rounded-2xl border ${stat.bg} p-4`}>
                <stat.icon className={`h-8 w-8 ${stat.color}`} />
              </div>
            </div>
          ))}
        </div>

        {/* Quick Access */}
        <div>
          <h2 className="text-lg font-bold text-white mb-4">เมนูจัดการ</h2>
          <div className="grid gap-4 sm:grid-cols-3">
            {quickLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="group flex items-center gap-4 bg-slate-900 border border-slate-800 hover:border-amber-500/40 rounded-2xl p-5 transition duration-200 hover:bg-slate-800/50"
              >
                <div className="rounded-xl bg-slate-800 group-hover:bg-amber-500/10 border border-slate-700 group-hover:border-amber-500/30 p-3 transition">
                  <link.icon className="h-5 w-5 text-slate-400 group-hover:text-amber-400 transition" />
                </div>
                <span className="font-semibold text-slate-300 group-hover:text-white transition text-sm">
                  {link.label}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
