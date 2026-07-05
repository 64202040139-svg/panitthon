"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { supabase } from "../../../lib/supabase";
import { Search, Calendar, Filter, FileText, ArrowRight, Loader2 } from "lucide-react";

export default function NewsPage() {
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("ทั้งหมด");

  const categories = ["ทั้งหมด", "ประชาสัมพันธ์", "กิจกรรม", "จัดซื้อจัดจ้าง", "ความสำเร็จ", "ประกาศ"];

  useEffect(() => {
    async function fetchNews() {
      try {
        setLoading(true);
        const { data, error } = await supabase
          .from("news")
          .select("*")
          .order("created_at", { ascending: false });

        if (!error && data) {
          setNews(data);
        }
      } catch (err) {
        console.error("Error fetching news:", err);
      } finally {
        setLoading(false);
      }
    }
    fetchNews();
  }, []);

  const filteredNews = news.filter((article) => {
    const matchesSearch =
      article.title.toLowerCase().includes(search.toLowerCase()) ||
      article.content.toLowerCase().includes(search.toLowerCase());
    
    const matchesCategory =
      selectedCategory === "ทั้งหมด" || article.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="bg-slate-50 text-slate-800 pb-16 min-h-screen">
      {/* Header Banner */}
      <header className="relative bg-gradient-to-r from-red-800 to-red-950 text-white py-20 overflow-hidden shadow-md">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_120%,rgba(251,191,36,0.12),transparent)]" />
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10 text-center sm:text-left">
          <span className="mb-3 inline-flex rounded-full bg-amber-500/20 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-amber-300 backdrop-blur">
            UPDATE & ACTIVITIES
          </span>
          <h1 className="text-3xl font-extrabold sm:text-5xl tracking-tight leading-tight">
            ข่าวประชาสัมพันธ์และกิจกรรม
          </h1>
          <p className="mt-4 max-w-3xl text-base sm:text-lg text-orange-100/90 font-light leading-relaxed">
            ติดตามความเคลื่อนไหว กิจกรรม ข่าวจัดซื้อจัดจ้าง และผลงานความสำเร็จของคณาจารย์และนักเรียนวิทยาลัยพณิชยการธนบุรี
          </p>
        </div>
      </header>

      {/* Main Grid & Filters */}
      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
        
        {/* Search & Filter Controls */}
        <section className="bg-white rounded-[2rem] border border-slate-200 p-6 mb-10 shadow-sm flex flex-col lg:flex-row gap-4 items-center justify-between">
          {/* Search Box */}
          <div className="relative w-full lg:w-96 group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400 group-focus-within:text-red-700 transition" />
            <input
              type="text"
              placeholder="ค้นหาหัวข้อข่าว หรือเนื้อหา..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-12 pr-4 py-3 rounded-full border border-slate-200 outline-none focus:border-red-600 focus:ring-2 focus:ring-red-100 transition text-sm font-light text-slate-700"
            />
          </div>

          {/* Category Chips */}
          <div className="flex flex-wrap gap-2 w-full lg:w-auto items-center justify-start lg:justify-end">
            <span className="text-xs font-semibold text-slate-500 mr-1 flex items-center gap-1 shrink-0">
              <Filter className="h-4 w-4" /> หมวดหมู่:
            </span>
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-full text-xs font-medium transition cursor-pointer ${
                  selectedCategory === cat
                    ? "bg-red-700 text-white shadow-sm"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </section>

        {/* News Grid */}
        {loading ? (
          <div className="flex flex-col items-center justify-center py-24 text-slate-500 gap-3">
            <Loader2 className="h-10 w-10 animate-spin text-red-700" />
            <p className="text-sm font-light">กำลังดึงข้อมูลข่าวสาร...</p>
          </div>
        ) : filteredNews.length === 0 ? (
          <div className="text-center py-20 bg-white border border-slate-200 rounded-[2.5rem] p-8 shadow-sm">
            <div className="inline-flex rounded-2xl bg-slate-50 p-4 mb-4 text-slate-400">
              <FileText className="h-10 w-10" />
            </div>
            <h3 className="text-lg font-bold text-slate-800">ไม่พบข้อมูลข่าวสาร</h3>
            <p className="text-slate-500 font-light text-sm mt-1">
              ลองระบุคำค้นหาอื่นหรือเปลี่ยนตัวเลือกหมวดหมู่ในการกรองข้อมูล
            </p>
          </div>
        ) : (
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {filteredNews.map((article) => (
              <article
                key={article.id}
                className="flex flex-col rounded-[2rem] border border-slate-200 bg-white overflow-hidden shadow-sm transition duration-300 hover:-translate-y-1.5 hover:shadow-xl group"
              >
                {/* Image */}
                <div className="relative aspect-[16/10] bg-slate-100 overflow-hidden">
                  {article.image_url ? (
                    <img
                      src={article.image_url}
                      alt={article.title}
                      className="w-full h-full object-cover transition duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-red-50 to-orange-50 text-red-800">
                      <FileText className="h-12 w-12 opacity-30" />
                    </div>
                  )}
                  <span className="absolute top-4 left-4 inline-flex rounded-full bg-red-700/90 text-white text-xs font-semibold px-3 py-1.5 shadow backdrop-blur-sm">
                    {article.category}
                  </span>
                </div>

                {/* Body */}
                <div className="p-6 flex flex-col flex-grow">
                  <div className="flex items-center gap-1.5 text-xs text-slate-500 mb-3">
                    <Calendar className="h-3.5 w-3.5" />
                    <span>
                      {new Date(article.created_at).toLocaleDateString("th-TH", {
                        day: "numeric",
                        month: "long",
                        year: "numeric",
                      })}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 group-hover:text-red-700 transition leading-snug line-clamp-2">
                    {article.title}
                  </h3>
                  <p className="text-sm text-slate-600 mt-3 leading-relaxed line-clamp-3 font-light">
                    {article.content}
                  </p>
                  
                  <div className="mt-auto pt-6 border-t border-slate-100 flex items-center justify-between">
                    <Link
                      href={`/news/${article.id}`}
                      className="inline-flex items-center text-sm font-semibold text-red-700 hover:text-red-800 hover:underline"
                    >
                      อ่านต่อ
                      <ArrowRight className="ml-1.5 h-3.5 w-3.5 transition group-hover:translate-x-1" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
