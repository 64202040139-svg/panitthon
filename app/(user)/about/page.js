import Link from "next/link";
import { GraduationCap, Award, CheckCircle, Target, Shield, Heart } from "lucide-react";

export const metadata = {
  title: "เกี่ยวกับวิทยาลัย - วิทยาลัยพณิชยการธนบุรี",
  description: "ประวัติ ปรัชญา วิสัยทัศน์ อัตลักษณ์ และเป้าหมายการดำเนินงานของวิทยาลัยพณิชยการธนบุรี",
};

export default function AboutPage() {
  const highlights = [
    {
      title: "ความเป็นเลิศทางวิชาชีพ",
      desc: "พัฒนานักเรียนให้มีความรู้ความสามารถเชิงวิชาชีพที่ตรงกับความต้องการจริงของภาคอุตสาหกรรมและตลาดแรงงานยุคดิจิทัล",
      icon: Award,
    },
    {
      title: "คุณธรรมนำความรู้",
      desc: "ส่งเสริมการมีจรรยาบรรณ คุณธรรม จริยธรรม ความมีวินัย ตรงต่อเวลา และความรับผิดชอบต่อหน้าที่และสังคม",
      icon: Shield,
    },
    {
      title: "เทคโนโลยีและนวัตกรรม",
      desc: "ประยุกต์ใช้เทคโนโลยีการศึกษาและนวัตกรรมใหม่ ๆ เพื่อการพัฒนาทักษะวิชาชีพและการจัดการเรียนการสอนอย่างต่อเนื่อง",
      icon: Target,
    },
  ];

  return (
    <div className="bg-slate-50 text-slate-800">
      {/* Header Banner */}
      <header className="relative bg-gradient-to-r from-red-800 to-red-950 text-white py-20 overflow-hidden shadow-md">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_120%,rgba(251,191,36,0.12),transparent)]" />
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10 text-center sm:text-left">
          <span className="mb-3 inline-flex rounded-full bg-amber-500/20 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-amber-300 backdrop-blur">
            ABOUT US
          </span>
          <h1 className="text-3xl font-extrabold sm:text-5xl tracking-tight leading-tight">
            เกี่ยวกับวิทยาลัยพณิชยการธนบุรี
          </h1>
          <p className="mt-4 max-w-3xl text-base sm:text-lg text-orange-100/90 font-light leading-relaxed">
            สถาบันการศึกษาสายอาชีพชั้นนำที่มุ่งสร้างคนดี คนเก่ง และพร้อมรับมือกับการเปลี่ยนแปลงในอนาคต มอบโอกาสและการศึกษาที่เสมอภาคเพื่อยกระดับทักษะชีวิตและวิชาชีพ
          </p>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 space-y-16">
        
        {/* Philosophy section */}
        <section className="grid gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7 bg-white rounded-[2.5rem] border border-slate-200 p-8 sm:p-10 shadow-sm relative overflow-hidden">
            <div className="absolute top-0 left-0 w-2 h-full bg-red-700" />
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-red-700 block mb-3">
              COLLEGE PHILOSOPHY
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 leading-tight">
              “ความรู้คู่ความดี ตรงต่อเวลา รู้หน้าที่ มีความรับผิดชอบ”
            </h2>
            <p className="mt-5 text-sm sm:text-base leading-relaxed text-slate-600 font-light">
              ปรัชญานี้คือแกนหลักและหัวใจสำคัญในการหล่อหลอมนักเรียนนักศึกษาของวิทยาลัยพณิชยการธนบุรี 
              เราเชื่อมั่นว่าทักษะทางวิชาชีพที่ยอดเยี่ยมต้องมาคู่กับคุณลักษณะทางจริยธรรมที่เข้มแข็ง 
              การตรงต่อเวลาและการเคารพหน้าที่ของตนเองจะเป็นสะพานนำทางเยาวชนไปสู่ความเป็นมืออาชีพและพลเมืองที่ดีในสังคมไทย
            </p>
          </div>

          <div className="lg:col-span-5 bg-gradient-to-br from-amber-50 to-orange-50/50 rounded-[2.5rem] border border-amber-200 p-8 sm:p-10 shadow-sm relative overflow-hidden">
            <h3 className="text-lg font-bold text-amber-900 mb-6 flex items-center gap-2">
              <CheckCircle className="h-5 w-5 text-amber-700" />
              จุดเน้นย้ำเชิงวิชาการ
            </h3>
            <ul className="space-y-4">
              <li className="flex gap-3">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-amber-500 text-red-950 text-xs font-bold shrink-0 mt-0.5">✓</span>
                <span className="text-sm text-slate-700 font-light">เรียนรู้วิธีการทำงานจริง ผ่านระบบฝึกประสบการณ์ในสถานประกอบการ</span>
              </li>
              <li className="flex gap-3">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-amber-500 text-red-950 text-xs font-bold shrink-0 mt-0.5">✓</span>
                <span className="text-sm text-slate-700 font-light">มุ่งพัฒนาทักษะภาษาอังกฤษและเทคโนโลยีดิจิทัลพื้นฐานในทุกแผนกวิชา</span>
              </li>
              <li className="flex gap-3">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-amber-500 text-red-950 text-xs font-bold shrink-0 mt-0.5">✓</span>
                <span className="text-sm text-slate-700 font-light">จัดกิจกรรมเสริมสร้างทักษะความสัมพันธ์และการทำงานเป็นทีมเป็นประจำ</span>
              </li>
            </ul>
          </div>
        </section>

        {/* Vision and Identity */}
        <section className="grid gap-8 md:grid-cols-2">
          {/* Vision card */}
          <div className="bg-white rounded-[2.5rem] border border-slate-200 p-8 sm:p-10 shadow-sm hover:shadow-md transition">
            <div className="inline-flex rounded-2xl bg-red-50 p-3.5 mb-6 text-red-700">
              <Target className="h-7 w-7" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-3">วิสัยทัศน์ (Vision)</h3>
            <p className="text-sm sm:text-base leading-relaxed text-slate-600 font-light">
              มุ่งมั่นพัฒนาคุณภาพการศึกษาสายอาชีพด้านบริหารธุรกิจและเทคโนโลยีธุรกิจดิจิทัล 
              ด้วยการใช้เทคโนโลยีสารสนเทศที่ทันสมัย เพื่อตอบสนองความต้องการที่ผันผวนของตลาดแรงงาน 
              และสร้างบัณฑิตผู้เรียนที่มีมาตรฐานระดับสากล โดยอาศัยความร่วมมืออย่างเหนียวแน่นกับทุกภาคส่วนของอุตสาหกรรม
            </p>
          </div>

          {/* Identity card */}
          <div className="bg-white rounded-[2.5rem] border border-slate-200 p-8 sm:p-10 shadow-sm hover:shadow-md transition">
            <div className="inline-flex rounded-2xl bg-amber-50 p-3.5 mb-6 text-amber-700">
              <GraduationCap className="h-7 w-7" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-3">อัตลักษณ์ (Identity)</h3>
            <p className="text-sm sm:text-base leading-relaxed text-slate-600 font-light">
              “มีจรรยาบรรณ เชี่ยวชาญวิชาชีพ”
              ผู้เรียนและบุคลากรของเราจะต้องยึดมั่นในความซื่อสัตย์สุจริต มีจรรยาบรรณวิชาชีพ 
              มีระเบียบวินัย พร้อมกับแสดงความเชี่ยวชาญ คล่องแคล่ว และแก้ปัญหาได้อย่างรวดเร็วในหน้างาน 
              ทำให้ได้รับความเชื่อถือและยอมรับจากสังคมภายนอก
            </p>
          </div>
        </section>

        {/* Highlight details with icons */}
        <section className="space-y-8">
          <div className="text-center max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold text-slate-900 sm:text-3xl">แนวทางเชิงยุทธศาสตร์</h3>
            <p className="text-slate-600 mt-3 font-light leading-relaxed text-sm sm:text-base">
              วิทยาลัยขับเคลื่อนพันธกิจด้วย 3 แนวทางหลัก เพื่อให้บรรลุถึงความเป็นเลิศในการศึกษาอย่างยั่งยืน
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {highlights.map((item) => (
              <div key={item.title} className="bg-white rounded-[2rem] border border-slate-200/80 p-8 shadow-sm">
                <div className="inline-flex rounded-2xl bg-slate-50 p-3.5 text-red-700 mb-5 border border-slate-100 shadow-inner">
                  <item.icon className="h-6 w-6" />
                </div>
                <h4 className="text-lg font-bold text-slate-900 mb-3">{item.title}</h4>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-light">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Call to Action */}
        <section className="rounded-[2.5rem] bg-gradient-to-br from-amber-50 to-orange-100/50 border border-amber-200/70 p-8 sm:p-10 text-center">
          <h3 className="text-xl font-bold text-amber-950 sm:text-2xl">สนใจเข้าชมวิทยาลัยหรือศึกษาต่อ</h3>
          <p className="text-sm text-amber-900/80 font-light mt-3 max-w-2xl mx-auto leading-relaxed">
            ท่านสามารถติดต่อสอบถามข้อมูลหลักสูตร การแนะแนววิชาชีพ หรือประสานงานความร่วมมือทางวิชาการได้ทุกเมื่อทางฝ่ายทะเบียนและประชาสัมพันธ์ของวิทยาลัย
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link
              href="/contact"
              className="rounded-full bg-red-700 px-6 py-3 font-bold text-white hover:bg-red-800 transition shadow"
            >
              ติดต่อฝ่ายประชาสัมพันธ์
            </Link>
            <Link
              href="/news"
              className="rounded-full border border-red-700/20 bg-white/60 px-6 py-3 font-semibold text-red-700 hover:bg-white transition"
            >
              ดูข่าวและปฏิทินกิจกรรม
            </Link>
          </div>
        </section>

      </main>
    </div>
  );
}
