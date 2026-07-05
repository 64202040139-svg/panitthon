import Link from "next/link";
import { GraduationCap, MapPin, Phone, Mail, Clock, ExternalLink, Play } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 mt-auto border-t-4 border-amber-500">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Logo & About Info */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="rounded-2xl bg-amber-500 p-2 text-slate-900 shadow-inner">
                <GraduationCap className="h-6 w-6" />
              </div>
              <span className="text-lg font-bold tracking-wide text-white">
                วิทยาลัยพณิชยการธนบุรี
              </span>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed">
              สถาบันการศึกษาสายอาชีพชั้นนำ มุ่งเน้นการพัฒนานักเรียนนักศึกษาทางด้านบริหารธุรกิจและเทคโนโลยีธุรกิจดิจิทัล ให้มีความรู้คู่คุณธรรม ตรงต่อเวลา รู้หน้าที่ และมีความรับผิดชอบ
            </p>
            <div className="flex space-x-3 pt-2">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                className="rounded-full bg-slate-800 p-2.5 hover:bg-amber-500 hover:text-slate-900 transition duration-300"
              >
                <ExternalLink className="h-5 w-5" />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noreferrer"
                className="rounded-full bg-slate-800 p-2.5 hover:bg-amber-500 hover:text-slate-900 transition duration-300"
              >
                <Play className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider border-l-4 border-amber-500 pl-3 mb-4">
              ลิงก์สำคัญ
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/" className="hover:text-amber-400 transition">
                  หน้าแรก
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-amber-400 transition">
                  เกี่ยวกับวิทยาลัย
                </Link>
              </li>
              <li>
                <Link href="/news" className="hover:text-amber-400 transition">
                  ข่าวประชาสัมพันธ์
                </Link>
              </li>
              <li>
                <Link href="/departments" className="hover:text-amber-400 transition">
                  แผนกวิชาที่เปิดสอน
                </Link>
              </li>
              <li>
                <Link href="/staff" className="hover:text-amber-400 transition">
                  ทำเนียบบุคลากร
                </Link>
              </li>
            </ul>
          </div>

          {/* Business Hours / Useful info */}
          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider border-l-4 border-amber-500 pl-3 mb-4">
              เวลาทำการ
            </h3>
            <ul className="space-y-3 text-sm text-slate-400">
              <li className="flex gap-2">
                <Clock className="h-5 w-5 text-amber-500 shrink-0" />
                <div>
                  <p className="font-medium text-slate-300">วันจันทร์ - วันศุกร์</p>
                  <p className="text-xs">08:00 น. - 16:30 น.</p>
                </div>
              </li>
              <li className="flex gap-2">
                <Clock className="h-5 w-5 text-red-500 shrink-0" />
                <div>
                  <p className="font-medium text-slate-300">เสาร์ - อาทิตย์ และวันหยุดราชการ</p>
                  <p className="text-xs">ปิดทำการ</p>
                </div>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider border-l-4 border-amber-500 pl-3 mb-4">
              ติดต่อเรา
            </h3>
            <ul className="space-y-3 text-sm text-slate-400">
              <li className="flex gap-2 items-start">
                <MapPin className="h-5 w-5 text-amber-500 shrink-0 mt-0.5" />
                <span>509 ซอยพาณิชยการธนบุรี แขวงวัดท่าพระ เขตบางกอกใหญ่ กรุงเทพฯ 10600</span>
              </li>
              <li className="flex gap-2 items-center">
                <Phone className="h-5 w-5 text-amber-500 shrink-0" />
                <span>02-412-2461</span>
              </li>
              <li className="flex gap-2 items-center">
                <Mail className="h-5 w-5 text-amber-500 shrink-0" />
                <span>info@panitthon.ac.th</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 mt-12 pt-8 text-center text-xs text-slate-500">
          <p>© {new Date().getFullYear()} วิทยาลัยพณิชยการธนบุรี. สงวนลิขสิทธิ์ทั้งหมด.</p>
        </div>
      </div>
    </footer>
  );
}
