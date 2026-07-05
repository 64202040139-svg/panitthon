"use client";

import { useState } from "react";
import { MapPin, Phone, Mail, Clock, Send, CheckCircle, Loader2 } from "lucide-react";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    // Simulate API request
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      setFormData({
        name: "",
        email: "",
        phone: "",
        subject: "",
        message: "",
      });
    }, 1500);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <div className="bg-slate-50 text-slate-800 pb-16 min-h-screen">
      {/* Header Banner */}
      <header className="relative bg-gradient-to-r from-red-800 to-red-950 text-white py-20 overflow-hidden shadow-md">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_120%,rgba(251,191,36,0.12),transparent)]" />
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10 text-center sm:text-left">
          <span className="mb-3 inline-flex rounded-full bg-amber-500/20 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-amber-300 backdrop-blur">
            GET IN TOUCH
          </span>
          <h1 className="text-3xl font-extrabold sm:text-5xl tracking-tight leading-tight">
            ติดต่อเรา
          </h1>
          <p className="mt-4 max-w-3xl text-base sm:text-lg text-orange-100/90 font-light leading-relaxed">
            ติดต่อสอบถามรายละเอียดเพิ่มเติมเกี่ยวกับการเรียนการสอน การรับสมัคร หรือการติดต่อหน่วยงานภายในวิทยาลัยพณิชยการธนบุรี
          </p>
        </div>
      </header>

      {/* Main Grid */}
      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid gap-10 lg:grid-cols-12">
          
          {/* Left Column: Contact Cards */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white rounded-[2rem] border border-slate-200 p-8 shadow-sm space-y-6">
              <h2 className="text-xl font-bold text-slate-900 border-l-4 border-amber-500 pl-3">
                ข้อมูลการติดต่อ
              </h2>

              <div className="space-y-6">
                {/* Address */}
                <div className="flex gap-4 items-start">
                  <div className="rounded-2xl bg-amber-50 p-3 text-amber-700 shrink-0 border border-amber-100 shadow-inner">
                    <MapPin className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-900 text-sm">ที่อยู่วิทยาลัย</h3>
                    <p className="text-slate-600 text-xs sm:text-sm mt-1 font-light leading-relaxed">
                      509 ซอยพาณิชยการธนบุรี แขวงวัดท่าพระ เขตบางกอกใหญ่ กรุงเทพมหานคร 10600
                    </p>
                  </div>
                </div>

                {/* Telephone */}
                <div className="flex gap-4 items-start">
                  <div className="rounded-2xl bg-amber-50 p-3 text-amber-700 shrink-0 border border-amber-100 shadow-inner">
                    <Phone className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-900 text-sm">เบอร์โทรศัพท์</h3>
                    <p className="text-slate-600 text-xs sm:text-sm mt-1 font-light">
                      02-412-2461 (ฝ่ายประชาสัมพันธ์)
                    </p>
                  </div>
                </div>

                {/* Email */}
                <div className="flex gap-4 items-start">
                  <div className="rounded-2xl bg-amber-50 p-3 text-amber-700 shrink-0 border border-amber-100 shadow-inner">
                    <Mail className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-900 text-sm">อีเมลติดต่อ</h3>
                    <p className="text-slate-600 text-xs sm:text-sm mt-1 font-light">
                      info@panitthon.ac.th
                    </p>
                  </div>
                </div>

                {/* Office hours */}
                <div className="flex gap-4 items-start">
                  <div className="rounded-2xl bg-amber-50 p-3 text-amber-700 shrink-0 border border-amber-100 shadow-inner">
                    <Clock className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-900 text-sm">เวลาทำการ</h3>
                    <p className="text-slate-600 text-xs sm:text-sm mt-1 font-light leading-relaxed">
                      วันจันทร์ - วันศุกร์: 08:00 น. - 16:30 น. <br />
                      <span className="text-red-600">(ปิดทำการวันเสาร์ - วันอาทิตย์ และวันหยุดนักขัตฤกษ์)</span>
                    </p>
                  </div>
                </div>

              </div>
            </div>

            {/* Embedded Google Map */}
            <div className="bg-white rounded-[2rem] border border-slate-200 overflow-hidden shadow-sm aspect-video">
              <iframe
                title="Panitthon Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m13!1m10!1m8!1m3!1d3875.981885449767!2d100.4727192!3d13.7316377!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x30e2985f47d4e5f7%3A0xe1c7fc017dcd785c!2z4Lin4Li04LiX4Lii4Liy4Lil4LiX4Lii4Lie4LiN4Li04LiK4Lii4LiB4Liy4Lij4LiY4LiZ4Lia4Li44Lij4Li1!5e0!3m2!1sth!2sth!4v1700000000000!5m2!1sth!2sth"
                className="w-full h-full border-none"
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-[2.5rem] border border-slate-200 p-8 sm:p-10 shadow-sm">
              <h2 className="text-xl font-bold text-slate-900 border-l-4 border-amber-500 pl-3 mb-6">
                ส่งข้อความหาเรา
              </h2>

              {submitted ? (
                <div className="bg-emerald-50 border border-emerald-100 rounded-3xl p-8 text-center space-y-3">
                  <div className="inline-flex rounded-full bg-emerald-100 p-3 text-emerald-700">
                    <CheckCircle className="h-8 w-8" />
                  </div>
                  <h3 className="text-lg font-bold text-emerald-950">ส่งข้อความสำเร็จแล้ว!</h3>
                  <p className="text-sm text-emerald-800 font-light max-w-sm mx-auto leading-relaxed">
                    ขอบคุณที่ติดต่อวิทยาลัยพณิชยการธนบุรี เจ้าหน้าที่ที่เกี่ยวข้องจะได้รับข้อความของท่านและติดต่อกลับโดยเร็วที่สุด
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="mt-4 rounded-full bg-slate-900 hover:bg-slate-800 text-white px-5 py-2.5 text-xs font-semibold transition"
                  >
                    ส่งข้อความอีกครั้ง
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid gap-6 sm:grid-cols-2">
                    {/* Name */}
                    <div className="space-y-2">
                      <label htmlFor="name" className="block text-xs font-bold uppercase tracking-wider text-slate-600">
                        ชื่อ - นามสกุล
                      </label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-2xl border border-slate-200 outline-none focus:border-red-600 focus:ring-2 focus:ring-red-100 transition text-sm font-light text-slate-700"
                        placeholder="กรอกชื่อ-นามสกุลของท่าน"
                      />
                    </div>

                    {/* Email */}
                    <div className="space-y-2">
                      <label htmlFor="email" className="block text-xs font-bold uppercase tracking-wider text-slate-600">
                        อีเมลติดต่อ
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-2xl border border-slate-200 outline-none focus:border-red-600 focus:ring-2 focus:ring-red-100 transition text-sm font-light text-slate-700"
                        placeholder="name@example.com"
                      />
                    </div>
                  </div>

                  <div className="grid gap-6 sm:grid-cols-2">
                    {/* Phone */}
                    <div className="space-y-2">
                      <label htmlFor="phone" className="block text-xs font-bold uppercase tracking-wider text-slate-600">
                        เบอร์โทรศัพท์
                      </label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-2xl border border-slate-200 outline-none focus:border-red-600 focus:ring-2 focus:ring-red-100 transition text-sm font-light text-slate-700"
                        placeholder="08X-XXX-XXXX"
                      />
                    </div>

                    {/* Subject */}
                    <div className="space-y-2">
                      <label htmlFor="subject" className="block text-xs font-bold uppercase tracking-wider text-slate-600">
                        เรื่องที่ต้องการติดต่อ
                      </label>
                      <input
                        id="subject"
                        name="subject"
                        type="text"
                        required
                        value={formData.subject}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-2xl border border-slate-200 outline-none focus:border-red-600 focus:ring-2 focus:ring-red-100 transition text-sm font-light text-slate-700"
                        placeholder="เช่น สอบถามเรื่องการสมัครเรียน หรือโควตา"
                      />
                    </div>
                  </div>

                  {/* Message */}
                  <div className="space-y-2">
                    <label htmlFor="message" className="block text-xs font-bold uppercase tracking-wider text-slate-600">
                      เนื้อหาข้อความ
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={5}
                      required
                      value={formData.message}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-2xl border border-slate-200 outline-none focus:border-red-600 focus:ring-2 focus:ring-red-100 transition text-sm font-light text-slate-700 resize-none"
                      placeholder="เขียนรายละเอียดข้อความของท่านตรงนี้..."
                    />
                  </div>

                  {/* Submit button */}
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-red-700 hover:bg-red-800 text-white py-3.5 px-6 font-bold transition shadow-md hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                  >
                    {loading ? (
                      <>
                        <Loader2 className="h-5 w-5 animate-spin" />
                        <span>กำลังส่งข้อมูล...</span>
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4" />
                        <span>ส่งข้อความ</span>
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>

        </div>
      </main>
    </div>
  );
}
