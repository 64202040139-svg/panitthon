"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, GraduationCap, Info, FileText, Users, BookOpen, Phone, Shield } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();

  // Scroll handler for dynamic navbar height and background opacity
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { name: "หน้าแรก", href: "/", icon: GraduationCap },
    { name: "เกี่ยวกับเรา", href: "/about", icon: Info },
    { name: "ข่าวประชาสัมพันธ์", href: "/news", icon: FileText },
    { name: "แผนกวิชา", href: "/departments", icon: BookOpen },
    { name: "บุคลากร", href: "/staff", icon: Users },
    { name: "ติดต่อเรา", href: "/contact", icon: Phone },
  ];

  const isActive = (path) => pathname === path;

  return (
    <nav
      className={`sticky top-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-red-800/95 text-white shadow-lg backdrop-blur-md py-3"
          : "bg-gradient-to-r from-red-700 via-red-800 to-orange-700 text-white py-4"
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo & School Name */}
          <div className="flex items-center gap-3">
            <Link href="/" className="flex items-center gap-2 group">
              <div className="rounded-2xl bg-amber-500 p-2 text-red-800 shadow-inner transition-transform duration-300 group-hover:rotate-12">
                <GraduationCap className="h-7 w-7" />
              </div>
              <div>
                <span className="block text-lg font-bold leading-tight tracking-wide text-amber-300 group-hover:text-amber-200 transition">
                  วิทยาลัยพณิชยการธนบุรี
                </span>
                <span className="block text-xs text-orange-100 font-medium">
                  Thonburi College of Commerce
                </span>
              </div>
            </Link>
          </div>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center gap-1">
            {navItems.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative flex items-center gap-1.5 px-4 py-2.5 rounded-full text-sm font-medium transition duration-200 ${
                    active
                      ? "bg-amber-500 text-red-950 font-semibold shadow-md"
                      : "hover:bg-white/10 text-white"
                  }`}
                >
                  <item.icon className="h-4 w-4" />
                  <span>{item.name}</span>
                </Link>
              );
            })}
            
            {/* Admin Login Shortcut Button */}
            <Link
              href="/admin"
              className="ml-3 flex items-center gap-1.5 rounded-full border border-amber-400 bg-amber-500/10 px-4 py-2 text-sm font-medium text-amber-300 transition duration-200 hover:bg-amber-500 hover:text-red-950"
            >
              <Shield className="h-4 w-4" />
              <span>แผงควบคุม</span>
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              type="button"
              className="inline-flex items-center justify-center rounded-2xl p-2.5 text-orange-100 hover:bg-white/10 hover:text-white focus:outline-none transition"
              aria-controls="mobile-menu"
              aria-expanded="false"
            >
              <span className="sr-only">เปิดเมนูหลัก</span>
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${
          isOpen ? "max-h-screen opacity-100 border-t border-red-900/50" : "max-h-0 opacity-0 pointer-events-none"
        }`}
        id="mobile-menu"
      >
        <div className="space-y-1.5 px-4 pb-4 pt-3 bg-red-900/95 shadow-inner backdrop-blur-lg">
          {navItems.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className={`flex items-center gap-3 px-4 py-3 rounded-2xl text-base font-medium transition ${
                  active
                    ? "bg-amber-500 text-red-950 font-semibold shadow-md"
                    : "hover:bg-white/10 text-white"
                }`}
              >
                <item.icon className="h-5 w-5" />
                <span>{item.name}</span>
              </Link>
            );
          })}
          
          <Link
            href="/admin"
            onClick={() => setIsOpen(false)}
            className="flex items-center gap-3 px-4 py-3 rounded-2xl text-base font-semibold text-amber-300 border border-amber-500/30 bg-amber-500/10 hover:bg-amber-500 hover:text-red-950 transition"
          >
            <Shield className="h-5 w-5" />
            <span>เข้าสู่ระบบหลังบ้าน (Admin)</span>
          </Link>
        </div>
      </div>
    </nav>
  );
}
