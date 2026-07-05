"use client";

import { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import Link from "next/link";
import { supabase } from "../../lib/supabase";
import {
  LayoutDashboard,
  Newspaper,
  Users,
  BookOpen,
  LogOut,
  GraduationCap,
  Menu,
  X,
  Shield,
  ChevronRight,
} from "lucide-react";

const navItems = [
  { href: "/admin/dashboard", label: "ภาพรวม", icon: LayoutDashboard },
  { href: "/admin/dashboard/news", label: "จัดการข่าว", icon: Newspaper },
  { href: "/admin/dashboard/staff", label: "บุคลากร", icon: Users },
  { href: "/admin/dashboard/departments", label: "แผนกวิชา", icon: BookOpen },
];

export default function AdminLayout({ children }) {
  const router = useRouter();
  const pathname = usePathname();
  const [session, setSession] = useState(undefined); // undefined = loading
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      if (!session && pathname !== "/admin/login") {
        router.replace("/admin/login");
      }
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        setSession(session);
        if (!session && pathname !== "/admin/login") {
          router.replace("/admin/login");
        }
      }
    );
    return () => subscription.unsubscribe();
  }, [pathname, router]);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.replace("/admin/login");
  };

  // Login page — render without sidebar
  if (pathname === "/admin/login") {
    return (
      <div className="min-h-screen bg-gradient-to-br from-red-900 via-red-800 to-orange-800">
        {children}
      </div>
    );
  }

  // Still loading session
  if (session === undefined) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-950">
        <div className="flex flex-col items-center gap-3 text-slate-400">
          <div className="h-8 w-8 rounded-full border-2 border-amber-500 border-t-transparent animate-spin" />
          <span className="text-sm">กำลังตรวจสอบสิทธิ์...</span>
        </div>
      </div>
    );
  }

  // No session — redirect handled in useEffect
  if (!session) return null;

  return (
    <div className="flex min-h-screen bg-slate-950 text-slate-100">
      {/* Overlay for mobile */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-20 bg-black/60 md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-30 w-64 bg-slate-900 border-r border-slate-800 flex flex-col transition-transform duration-300 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        } md:translate-x-0 md:static md:flex`}
      >
        {/* Sidebar Header */}
        <div className="flex items-center gap-3 px-5 py-5 border-b border-slate-800">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-amber-500 text-red-950 shadow">
            <GraduationCap className="h-6 w-6" />
          </div>
          <div>
            <p className="text-sm font-bold text-amber-400 leading-tight">พณิชยการธนบุรี</p>
            <p className="text-[10px] text-slate-500 flex items-center gap-1">
              <Shield className="h-2.5 w-2.5" /> Admin Panel
            </p>
          </div>
          <button
            onClick={() => setSidebarOpen(false)}
            className="ml-auto md:hidden text-slate-500 hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Nav links */}
        <nav className="flex-1 space-y-1 p-4">
          {navItems.map((item) => {
            const active =
              item.href === "/admin/dashboard"
                ? pathname === "/admin/dashboard"
                : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setSidebarOpen(false)}
                className={`flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium transition-all duration-200 group ${
                  active
                    ? "bg-amber-500 text-red-950 shadow"
                    : "text-slate-400 hover:bg-slate-800 hover:text-white"
                }`}
              >
                <item.icon className="h-4 w-4 shrink-0" />
                <span>{item.label}</span>
                {active && <ChevronRight className="h-3.5 w-3.5 ml-auto" />}
              </Link>
            );
          })}
        </nav>

        {/* User info + logout */}
        <div className="border-t border-slate-800 p-4 space-y-2">
          <div className="flex items-center gap-2.5 px-2 py-1.5">
            <div className="h-7 w-7 rounded-full bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400 text-xs font-bold">
              A
            </div>
            <div>
              <p className="text-xs font-medium text-slate-300 leading-none">
                {session?.user?.email?.split("@")[0] || "Admin"}
              </p>
              <p className="text-[10px] text-slate-600 mt-0.5">เจ้าหน้าที่ระบบ</p>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="flex w-full items-center gap-2.5 rounded-2xl px-4 py-2.5 text-sm font-medium text-red-400 hover:bg-red-500/10 hover:text-red-300 transition"
          >
            <LogOut className="h-4 w-4" />
            ออกจากระบบ
          </button>
          <Link
            href="/"
            className="flex w-full items-center gap-2.5 rounded-2xl px-4 py-2.5 text-sm font-medium text-slate-500 hover:bg-slate-800 hover:text-slate-300 transition"
          >
            <GraduationCap className="h-4 w-4" />
            กลับเว็บหลัก
          </Link>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex flex-1 flex-col overflow-hidden">
        {/* Top bar (mobile) */}
        <div className="sticky top-0 z-10 flex items-center gap-3 border-b border-slate-800 bg-slate-950/90 px-4 py-3 md:hidden backdrop-blur">
          <button
            onClick={() => setSidebarOpen(true)}
            className="rounded-xl p-2 text-slate-400 hover:bg-slate-800 hover:text-white transition"
          >
            <Menu className="h-5 w-5" />
          </button>
          <span className="text-sm font-semibold text-amber-400">แผงควบคุม Admin</span>
        </div>

        <main className="flex-1 overflow-y-auto p-5 md:p-8">
          {children}
        </main>
      </div>
    </div>
  );
}
