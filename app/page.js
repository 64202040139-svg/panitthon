import Link from "next/link";
import { supabase } from "../lib/supabase";
import { 
  Calculator, 
  Laptop, 
  Megaphone, 
  Briefcase, 
  GraduationCap, 
  BookOpen, 
  Users, 
  Phone, 
  ArrowRight, 
  ExternalLink,
  Calendar,
  FileText,
  Award
} from "lucide-react";

export const dynamic = "force-dynamic";
export const revalidate = 0;

// Helper to map icon name to Lucide Component
function getDepartmentIcon(iconName) {
  switch (iconName) {
    case "Calculator":
      return <Calculator className="h-8 w-8 text-amber-500" />;
    case "Megaphone":
      return <Megaphone className="h-8 w-8 text-amber-500" />;
    case "Laptop":
      return <Laptop className="h-8 w-8 text-amber-500" />;
    case "Briefcase":
      return <Briefcase className="h-8 w-8 text-amber-500" />;
    default:
      return <BookOpen className="h-8 w-8 text-amber-500" />;
  }
}

export default async function HomePage() {
  // Fetch latest 3 news articles from Supabase
  let newsArticles = [];
  try {
    const { data, error } = await supabase
      .from("news")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(3);
    
    if (!error && data) {
      newsArticles = data;
    }
  } catch (err) {
    console.error("Failed to fetch news:", err);
  }

  // Fetch departments from Supabase
  let departments = [];
  try {
    const { data, error } = await supabase
      .from("departments")
      .select("*")
      .order("id", { ascending: true });
    
    if (!error && data) {
      departments = data;
    }
  } catch (err) {
    console.error("Failed to fetch departments:", err);
  }

  // Fallback data if DB is empty/fails
  const fallbackNews = [
    {
      id: 1,
      title: "เปิดรับสมัครนักเรียนใหม่ ประจำปีการศึกษา 2568 (รอบโควตา)",
      content: "วิทยาลัยพณิชยการธนบุรีเปิดรับสมัครนักเรียนใหม่ระดับ ปวช. และ ปวส. ประจำปีการศึกษา 2568...",
      category: "ประชาสัมพันธ์",
      created_at: new Date().toISOString(),
      image_url: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800&auto=format&fit=crop&q=60"
    }
  ];

  const finalNews = newsArticles.length > 0 ? newsArticles : fallbackNews;

  const systemShortcuts = [
    { 
      title: "ระบบลงทะเบียนเรียน (RMS)", 
      subtitle: "ตรวจสอบตารางเรียน ผลการเรียน และลงทะเบียน",
      url: "#", 
      icon: "Grade"
    },
    { 
      title: "ระบบเช็คชื่อกิจกรรม", 
      subtitle: "ติดตามประวัติการเข้าร่วมกิจกรรมและชั่วโมงโฮมรูม",
      url: "#", 
      icon: "Check"
    },
    { 
      title: "ระบบรับสมัครออนไลน์", 
      subtitle: "เข้าสู่ระบบรับสมัครนักศึกษาใหม่ ปวช. / ปวส.",
      url: "#", 
      icon: "Enroll"
    },
    { 
      title: "ห้องสมุดอิเล็กทรอนิกส์", 
      subtitle: "ค้นหาหนังสือและเข้าถึงฐานข้อมูลวิชาการดิจิทัล",
      url: "#", 
      icon: "Library"
    },
  ];

  return (
    <div className="pb-16">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-red-800 via-red-900 to-orange-800 text-white py-24 sm:py-32 shadow-xl">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(251,191,36,0.15),transparent)] pointer-events-none" />
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
            {/* Left Column: Intro */}
            <div className="lg:col-span-7 space-y-6">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/25 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-amber-300 backdrop-blur-sm border border-amber-500/20">
                <Award className="h-3.5 w-3.5" /> วิทยาลัยพณิชยการธนบุรี
              </span>
              <h1 className="text-4xl font-extrabold sm:text-6xl tracking-tight leading-[1.15]">
                สร้างอนาคตด้วย <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-amber-400 to-yellow-200">
                  ทักษะวิชาชีพชั้นนำ
                </span>
              </h1>
              <p className="max-w-2xl text-lg text-orange-100 sm:text-xl font-light leading-relaxed">
                สถาบันอาชีวศึกษาชั้นเลิศด้านบริหารธุรกิจและเทคโนโลยี มุ่งเน้นสร้างผู้ประกอบการรุ่นใหม่ที่มีทักษะการทำงานในยุคดิจิทัล ควบคู่ไปกับความรับผิดชอบต่อสังคม
              </p>
              
              <div className="flex flex-wrap gap-4 pt-2">
                <Link
                  href="/news"
                  className="inline-flex items-center justify-center rounded-full bg-amber-500 px-6 py-3.5 font-bold text-red-950 shadow-lg shadow-amber-500/20 transition-all duration-300 hover:bg-amber-400 hover:translate-x-1"
                >
                  ข่าวประชาสัมพันธ์
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center rounded-full border border-white/30 bg-white/10 px-6 py-3.5 font-semibold text-white transition hover:bg-white/20"
                >
                  ติดต่อเรา
                </Link>
              </div>

              {/* Stat Badges */}
              <div className="grid grid-cols-3 gap-4 pt-6 max-w-lg border-t border-white/10">
                <div className="p-3 bg-white/5 rounded-2xl border border-white/5">
                  <div className="text-2xl sm:text-3xl font-extrabold text-amber-300">65+</div>
                  <div className="text-xs text-orange-100/70 mt-1 font-light">ปีแห่งคุณภาพ</div>
                </div>
                <div className="p-3 bg-white/5 rounded-2xl border border-white/5">
                  <div className="text-2xl sm:text-3xl font-extrabold text-amber-300">100%</div>
                  <div className="text-xs text-orange-100/70 mt-1 font-light">พร้อมทำงานจริง</div>
                </div>
                <div className="p-3 bg-white/5 rounded-2xl border border-white/5">
                  <div className="text-2xl sm:text-3xl font-extrabold text-amber-300">20,000+</div>
                  <div className="text-xs text-orange-100/70 mt-1 font-light">ศิษย์เก่าความสำเร็จ</div>
                </div>
              </div>
            </div>

            {/* Right Column: Featured Image / Welcome card */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="w-full max-w-md rounded-[2.5rem] border border-white/15 bg-white/10 p-8 shadow-2xl backdrop-blur-md relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/10 rounded-full blur-2xl" />
                <h3 className="text-2xl font-bold text-amber-300">ปรัชญาวิทยาลัย</h3>
                <p className="text-amber-100/80 text-sm mt-1 italic">"ความรู้คู่ความดี ตรงต่อเวลา รู้หน้าที่ มีความรับผิดชอบ"</p>
                
                <div className="mt-8 space-y-4">
                  <div className="flex gap-4 items-start">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-amber-500 text-red-950 font-bold shrink-0 text-sm mt-0.5">1</div>
                    <p className="text-sm text-slate-100 leading-relaxed font-light">
                      <strong className="text-white block font-medium">ความเชี่ยวชาญระดับมืออาชีพ</strong>
                      หลักสูตรทันสมัยตามความต้องการตลาด มีเครื่องมือห้องปฏิบัติการครบครัน
                    </p>
                  </div>
                  <div className="flex gap-4 items-start">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-amber-500 text-red-950 font-bold shrink-0 text-sm mt-0.5">2</div>
                    <p className="text-sm text-slate-100 leading-relaxed font-light">
                      <strong className="text-white block font-medium">ความร่วมมือกับธุรกิจ (MOU)</strong>
                      ฝึกงานกับองค์กรชั้นนำ เพื่อเสริมโอกาสในการหางานหลังเรียนจบ
                    </p>
                  </div>
                  <div className="flex gap-4 items-start">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-amber-500 text-red-950 font-bold shrink-0 text-sm mt-0.5">3</div>
                    <p className="text-sm text-slate-100 leading-relaxed font-light">
                      <strong className="text-white block font-medium">สิ่งแวดล้อมเพื่อการเรียนรู้</strong>
                      แคมปัสร่มรื่น ทันสมัย เดินทางสะดวกใจกลางกรุงเทพมหานคร
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured News Section */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between mb-12 gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-red-700 block mb-1">
              NEWS &amp; ACTIVITIES
            </span>
            <h2 className="text-3xl font-extrabold text-slate-900 sm:text-4xl">
              ข่าวเด่นและกิจกรรมล่าสุด
            </h2>
          </div>
          <Link
            href="/news"
            className="inline-flex items-center text-sm font-semibold text-red-700 hover:text-red-800 transition"
          >
            ข่าวสารทั้งหมด
            <ArrowRight className="ml-1 h-4 w-4" />
          </Link>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {finalNews.map((article) => (
            <article
              key={article.id}
              className="flex flex-col rounded-[2rem] border border-slate-200 bg-white overflow-hidden shadow-sm transition duration-300 hover:-translate-y-1.5 hover:shadow-xl group"
            >
              {/* Card Image */}
              <div className="relative aspect-[16/10] bg-slate-100 overflow-hidden">
                {article.image_url ? (
                  <img
                    src={article.image_url}
                    alt={article.title}
                    className="w-full h-full object-cover transition duration-500 group-hover:scale-105"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-red-100 to-orange-100 text-red-800">
                    <FileText className="h-12 w-12 opacity-40" />
                  </div>
                )}
                <span className="absolute top-4 left-4 inline-flex rounded-full bg-red-700/90 text-white text-xs font-semibold px-3.5 py-1 shadow backdrop-blur-sm">
                  {article.category}
                </span>
              </div>

              {/* Card Body */}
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
                <div className="mt-auto pt-6">
                  <Link
                    href={`/news/${article.id}`}
                    className="inline-flex items-center text-sm font-semibold text-red-700 group-hover:text-red-800 hover:underline"
                  >
                    อ่านต่อ
                    <ArrowRight className="ml-1.5 h-3.5 w-3.5 transition group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Departments Section */}
      <section className="bg-slate-100 py-20 border-y border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-red-700 block mb-1">
              ACADEMIC DEPARTMENTS
            </span>
            <h2 className="text-3xl font-extrabold text-slate-900 sm:text-4xl">
              สาขาวิชาชีพที่เปิดสอน
            </h2>
            <p className="text-slate-600 mt-4 font-light leading-relaxed">
              เลือกสายการเรียนที่เหมาะสม เพื่อความก้าวหน้าในอาชีพและตอบโจทย์ตลาดงานสมัยใหม่
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {departments.map((dept) => (
              <div
                key={dept.id}
                className="bg-white rounded-[2rem] border border-slate-200/60 p-7 shadow-sm transition duration-300 hover:border-amber-400 hover:shadow-xl hover:-translate-y-1"
              >
                <div className="inline-flex rounded-2xl bg-amber-50 p-4 mb-5 shadow-inner">
                  {getDepartmentIcon(dept.icon)}
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-3 leading-snug">
                  {dept.name}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed font-light mb-4 line-clamp-3">
                  {dept.description}
                </p>
                <Link
                  href="/departments"
                  className="inline-flex items-center text-xs font-semibold text-red-700 hover:text-red-800 transition"
                >
                  รายละเอียดเพิ่มเติม
                  <ArrowRight className="ml-1 h-3.5 w-3.5" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Shortcuts to Information Systems */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-red-700 block mb-1">
            INFORMATION SYSTEMS
          </span>
          <h2 className="text-3xl font-extrabold text-slate-900 sm:text-4xl">
            ลิงก์ด่วนระบบสารสนเทศ
          </h2>
          <p className="text-slate-600 mt-4 font-light leading-relaxed">
            ช่องทางลัดเข้าสู่ระบบงานต่าง ๆ ของวิทยาลัย สำหรับนักเรียน นักศึกษา และคณาจารย์
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {systemShortcuts.map((sys) => (
            <a
              key={sys.title}
              href={sys.url}
              className="flex flex-col rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm transition duration-300 hover:border-red-300 hover:bg-red-50/50 hover:shadow-lg group"
            >
              <div className="mb-4 inline-flex items-center justify-center rounded-2xl bg-red-50 p-3 text-red-700 group-hover:bg-red-700 group-hover:text-white transition duration-300 self-start">
                <ExternalLink className="h-5 w-5" />
              </div>
              <h3 className="text-base font-bold text-slate-900 leading-snug group-hover:text-red-800 transition">
                {sys.title}
              </h3>
              <p className="text-xs text-slate-500 mt-2 font-light leading-relaxed flex-grow">
                {sys.subtitle}
              </p>
            </a>
          ))}
        </div>
      </section>

      {/* CTA section */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-[2.5rem] bg-gradient-to-r from-red-800 to-red-950 px-8 py-12 text-center text-white shadow-xl relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_70%,rgba(251,191,36,0.1),transparent)] pointer-events-none" />
          <h2 className="text-2xl font-bold sm:text-4xl">
            พร้อมก้าวเข้าสู่รั้ววิทยาลัยพาณิชยการธนบุรีหรือยัง?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm sm:text-base text-red-100 font-light leading-relaxed">
            สมัครเรียนออนไลน์ได้ทันทีผ่านเว็บไซต์ หรือเข้ามาสอบถามรายละเอียดเกี่ยวกับหลักสูตรและโควตาพิเศษที่ฝ่ายประชาสัมพันธ์
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link
              href="/contact"
              className="rounded-full bg-amber-500 px-6 py-3 font-bold text-red-950 hover:bg-amber-400 transition"
            >
              ติดต่อฝ่ายประชาสัมพันธ์
            </Link>
            <Link
              href="/about"
              className="rounded-full border border-white/20 bg-white/5 px-6 py-3 font-semibold hover:bg-white/10 transition"
            >
              เรียนรู้เพิ่มเติม
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
