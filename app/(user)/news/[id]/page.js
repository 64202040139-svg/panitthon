import Link from "next/link";
import { notFound } from "next/navigation";
import { supabase } from "../../../../lib/supabase";
import { Calendar, ArrowLeft, Download, FileText, Share2, Tag } from "lucide-react";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export default async function NewsDetailPage({ params }) {
  const { id } = await params;

  // Fetch article
  let article = null;
  try {
    const { data, error } = await supabase
      .from("news")
      .select("*")
      .eq("id", id)
      .single();

    if (!error && data) {
      article = data;
    }
  } catch (err) {
    console.error("Failed to fetch news detail:", err);
  }

  if (!article) {
    notFound();
  }

  // Fetch related news (excluding current)
  let relatedNews = [];
  try {
    const { data } = await supabase
      .from("news")
      .select("*")
      .neq("id", id)
      .order("created_at", { ascending: false })
      .limit(3);
    if (data) relatedNews = data;
  } catch (err) {
    console.error(err);
  }

  return (
    <div className="bg-slate-50 text-slate-800 pb-16 min-h-screen">
      {/* Header Banner */}
      <header className="relative bg-gradient-to-r from-red-800 to-red-950 text-white py-16 overflow-hidden shadow-md">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_120%,rgba(251,191,36,0.12),transparent)]" />
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 relative z-10">
          <Link
            href="/news"
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-orange-200 hover:text-white transition mb-6"
          >
            <ArrowLeft className="h-4 w-4" /> กลับหน้าข่าวทั้งหมด
          </Link>
          
          <div className="flex items-center gap-2 mb-3">
            <span className="inline-flex items-center gap-1 rounded-full bg-amber-500/20 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-amber-300 backdrop-blur">
              <Tag className="h-3 w-3" /> {article.category}
            </span>
          </div>

          <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight leading-tight">
            {article.title}
          </h1>

          <div className="flex items-center gap-2 text-xs sm:text-sm text-orange-100/80 mt-4 font-light">
            <Calendar className="h-4 w-4 text-amber-400" />
            <span>
              วันเผยแพร่:{" "}
              {new Date(article.created_at).toLocaleDateString("th-TH", {
                day: "numeric",
                month: "long",
                year: "numeric",
              })}
            </span>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-10">
        <article className="bg-white rounded-[2.5rem] border border-slate-200 overflow-hidden shadow-sm p-6 sm:p-10">
          
          {/* Main Image */}
          {article.image_url && (
            <div className="rounded-3xl overflow-hidden mb-8 border border-slate-200 bg-slate-100 aspect-[16/9]">
              <img
                src={article.image_url}
                alt={article.title}
                className="w-full h-full object-cover"
              />
            </div>
          )}

          {/* News Text */}
          <div className="prose prose-slate max-w-none text-slate-700 leading-8 font-light text-base sm:text-lg whitespace-pre-line">
            {article.content}
          </div>

          {/* Download File Section */}
          {article.file_url && (
            <div className="mt-10 rounded-[2rem] border border-red-100 bg-red-50/50 p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="rounded-2xl bg-red-100 p-3 text-red-700">
                  <FileText className="h-6 w-6" />
                </div>
                <div className="text-left">
                  <h3 className="font-semibold text-slate-900 text-sm sm:text-base">เอกสารแนบข่าวประชาสัมพันธ์</h3>
                  <p className="text-xs text-slate-500 font-light mt-0.5">ประเภทไฟล์: PDF / เอกสารดาวน์โหลดประกอบข่าว</p>
                </div>
              </div>
              <a
                href={article.file_url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-red-700 hover:bg-red-800 text-white px-5 py-3 text-xs sm:text-sm font-semibold transition shadow-sm w-full sm:w-auto justify-center"
              >
                <Download className="h-4 w-4" /> ดาวน์โหลดเอกสาร
              </a>
            </div>
          )}
        </article>

        {/* Related News */}
        {relatedNews.length > 0 && (
          <section className="mt-16">
            <h2 className="text-xl font-bold text-slate-900 border-l-4 border-amber-500 pl-3 mb-6">
              ข่าวสารอื่น ๆ ที่น่าสนใจ
            </h2>
            <div className="grid gap-6 sm:grid-cols-3">
              {relatedNews.map((rel) => (
                <Link
                  key={rel.id}
                  href={`/news/${rel.id}`}
                  className="bg-white rounded-3xl border border-slate-200/80 p-5 shadow-sm block hover:shadow-md hover:border-red-300 transition group"
                >
                  <span className="text-[10px] font-bold text-red-700 bg-red-50 px-2.5 py-1 rounded-full">
                    {rel.category}
                  </span>
                  <h3 className="text-sm font-semibold text-slate-800 mt-3 group-hover:text-red-700 leading-snug line-clamp-2">
                    {rel.title}
                  </h3>
                  <span className="text-[10px] text-slate-400 block mt-2">
                    {new Date(rel.created_at).toLocaleDateString("th-TH")}
                  </span>
                </Link>
              ))}
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
