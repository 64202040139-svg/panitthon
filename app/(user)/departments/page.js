import { supabase } from "../../../lib/supabase";
import { 
  Calculator, 
  Laptop, 
  Megaphone, 
  Briefcase, 
  BookOpen, 
  CheckCircle,
  Users,
  Award
} from "lucide-react";

export const dynamic = "force-dynamic";
export const revalidate = 0;

function getDeptIcon(iconName) {
  const css = "h-10 w-10 text-amber-600";
  switch (iconName) {
    case "Calculator":
      return <Calculator className={css} />;
    case "Megaphone":
      return <Megaphone className={css} />;
    case "Laptop":
      return <Laptop className={css} />;
    case "Briefcase":
      return <Briefcase className={css} />;
    default:
      return <BookOpen className={css} />;
  }
}

export default async function DepartmentsPage() {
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
    console.error("Error fetching departments:", err);
  }

  // Fallback static data if empty
  const fallbackDepts = [
    { 
      id: 1, 
      name: "แผนกวิชาการบัญชี (Accounting)", 
      description: "มุ่งเน้นการเรียนรู้ด้านการจัดทำบัญชี ตรวจสอบบัญชี และภาษีอากรอย่างเป็นระบบด้วยเทคโนโลยีสมัยใหม่", 
      icon: "Calculator" 
    },
    { 
      id: 2, 
      name: "แผนกวิชาการตลาด (Marketing)", 
      description: "เรียนรู้พฤติกรรมผู้บริโภค การวางแผนกลยุทธ์การขาย และเทคนิคการทำตลาดออนไลน์เพื่อความสำเร็จในธุรกิจ", 
      icon: "Megaphone" 
    },
    { 
      id: 3, 
      name: "แผนกวิชาเทคโนโลยีธุรกิจดิจิทัล (Digital Business Technology)", 
      description: "ศึกษาด้านเทคโนโลยีสารสนเทศ การพัฒนาซอฟต์แวร์ เว็บไซต์ และการวิเคราะห์ข้อมูลสำหรับธุรกิจดิจิทัล", 
      icon: "Laptop" 
    },
    { 
      id: 4, 
      name: "แผนกวิชาการจัดการสำนักงาน (Office Management)", 
      description: "พัฒนาทักษะการบริหารงานเอกสาร การประสานงาน และระบบสารสนเทศสำนักงานเพื่อรองรับความต้องการระดับสากล", 
      icon: "Briefcase" 
    }
  ];

  const finalDepts = departments.length > 0 ? departments : fallbackDepts;

  // Add rich mock details for each department to make it look highly premium
  const deptDetails = {
    "Calculator": {
      focus: ["การจัดบัญชีบริษัท", "การตรวจสอบภายใน", "การจัดการภาษีอากร", "โปรแกรมบัญชีสำเร็จรูป Express"],
      jobs: ["พนักงานบัญชี", "เจ้าหน้าที่ตรวจสอบบัญชี", "พนักงานธุรการการเงิน", "เจ้าหน้าที่ฝ่ายจัดซื้อ"],
      tag: "ปวช. / ปวส. (มีแผนกทวิภาคี)"
    },
    "Megaphone": {
      focus: ["การทำตลาดออนไลน์ (Digital Ads)", "การวิเคราะห์พฤติกรรมผู้บริโภค", "การสร้างแบรนด์และการโฆษณา", "การสื่อสารการตลาด"],
      jobs: ["นักการตลาดดิจิทัล", "เจ้าหน้าที่ดูแลคอนเทนต์", "พนักงานส่งเสริมการขาย", "ผู้จัดงานกิจกรรมแบรนด์"],
      tag: "ปวช. / ปวส. (เปิดรับโควตาพิเศษ)"
    },
    "Laptop": {
      focus: ["การพัฒนาเว็บไซต์ (Next.js/HTML)", "เทคโนโลยีคลาวด์และการดูแลฐานข้อมูล", "การทำสื่อประสม (Multimedia)", "เทคนิคอีคอมเมิร์ซ"],
      jobs: ["นักพัฒนาเว็บไซต์", "ผู้ดูแลระบบเครือข่าย", "นักออกแบบกราฟิกเบื้องต้น", "ผู้ประกอบการอีคอมเมิร์ซ"],
      tag: "ปวช. / ปวส. (แผนกยอดนิยม)"
    },
    "Briefcase": {
      focus: ["การพิมพ์สัมผัสและความเร็วสูง", "การจัดการเอกสารสารสนเทศ", "ความรู้ด้านงานจดหมายธุรกิจ", "การสื่อสารประสานงาน"],
      jobs: ["เลขานุการผู้บริหาร", "เจ้าหน้าที่ฝ่ายประสานงาน", "พนักงานบริหารเอกสาร", "เจ้าหน้าที่ฝ่ายบริหารทั่วไป"],
      tag: "ปวช. / ปวส. (โอกาสทำงานสูง)"
    }
  };

  return (
    <div className="bg-slate-50 text-slate-800 pb-16 min-h-screen">
      {/* Header Banner */}
      <header className="relative bg-gradient-to-r from-red-800 to-red-950 text-white py-20 overflow-hidden shadow-md">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_120%,rgba(251,191,36,0.12),transparent)]" />
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10 text-center sm:text-left">
          <span className="mb-3 inline-flex rounded-full bg-amber-500/20 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-amber-300 backdrop-blur">
            ACADEMICS
          </span>
          <h1 className="text-3xl font-extrabold sm:text-5xl tracking-tight leading-tight">
            สาขาวิชาชีพหลักที่เปิดสอน
          </h1>
          <p className="mt-4 max-w-3xl text-base sm:text-lg text-orange-100/90 font-light leading-relaxed">
            มุ่งเน้นความเป็นเลิศทางด้านการจัดการธุรกิจ การเงิน และเทคโนโลยีดิจิทัล ด้วยนวัตกรรมการเรียนรู้และระบบปฏิบัติการที่ครบครัน
          </p>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="space-y-12">
          {finalDepts.map((dept) => {
            const details = deptDetails[dept.icon] || {
              focus: ["ทักษะเฉพาะทาง", "ทักษะเทคโนโลยี", "จรรยาบรรณวิชาชีพ"],
              jobs: ["พนักงานในสถานประกอบการ", "ผู้ประกอบการอิสระ"],
              tag: "ปวช. / ปวส."
            };

            return (
              <section
                key={dept.id}
                className="bg-white rounded-[2.5rem] border border-slate-200 p-8 sm:p-10 shadow-sm transition duration-300 hover:shadow-xl hover:border-amber-400 grid gap-8 lg:grid-cols-12"
              >
                {/* Icon & Description Column */}
                <div className="lg:col-span-6 space-y-4">
                  <div className="flex items-center gap-4">
                    <div className="rounded-2xl bg-amber-50 p-4 border border-amber-100 shadow-inner">
                      {getDeptIcon(dept.icon)}
                    </div>
                    <div>
                      <span className="inline-flex rounded-full bg-red-50 text-red-800 text-[10px] font-bold px-3 py-1 uppercase border border-red-100">
                        {details.tag}
                      </span>
                      <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mt-1 leading-snug">
                        {dept.name}
                      </h2>
                    </div>
                  </div>
                  <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-light pt-2">
                    {dept.description}
                  </p>
                </div>

                {/* Focus Areas Column */}
                <div className="lg:col-span-3 space-y-3 bg-slate-50 rounded-3xl p-6 border border-slate-100 shadow-inner">
                  <h3 className="text-sm font-bold text-slate-800 flex items-center gap-1.5 border-b border-slate-200 pb-2">
                    <Award className="h-4 w-4 text-red-700" />
                    วิชาเอก/เนื้อหาหลัก
                  </h3>
                  <ul className="space-y-2">
                    {details.focus.map((item) => (
                      <li key={item} className="flex gap-2 text-xs text-slate-600 font-light items-center">
                        <CheckCircle className="h-3.5 w-3.5 text-amber-500 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Job Opportunities Column */}
                <div className="lg:col-span-3 space-y-3 bg-red-50/30 rounded-3xl p-6 border border-red-100/50 shadow-inner">
                  <h3 className="text-sm font-bold text-slate-800 flex items-center gap-1.5 border-b border-red-100/50 pb-2">
                    <Users className="h-4 w-4 text-red-700" />
                    โอกาสในการประกอบอาชีพ
                  </h3>
                  <ul className="space-y-2">
                    {details.jobs.map((item) => (
                      <li key={item} className="flex gap-2 text-xs text-slate-700 font-light items-center">
                        <span className="w-1.5 h-1.5 rounded-full bg-red-700 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </section>
            );
          })}
        </div>
      </main>
    </div>
  );
}
