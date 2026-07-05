import { supabase } from "../../../lib/supabase";
import { Users, Mail, User, ShieldAlert } from "lucide-react";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export default async function StaffPage() {
  // Fetch staff list from Supabase
  let staffList = [];
  try {
    const { data, error } = await supabase
      .from("staff")
      .select("*")
      .order("id", { ascending: true });
    if (!error && data) {
      staffList = data;
    }
  } catch (err) {
    console.error("Failed to fetch staff:", err);
  }

  // Fallback if empty/error
  const fallbackStaff = [
    { id: 1, name: "ดร.สมชาย ใจดี", position: "ผู้อำนวยการวิทยาลัยพณิชยการธนบุรี", department: "ผู้บริหาร" },
    { id: 2, name: "นางสาวอรวรรณ มุ่งมั่น", position: "รองผู้อำนวยการฝ่ายวิชาการ", department: "ผู้บริหาร" },
    { id: 3, name: "นายวิรัช เก่งกาจ", position: "หัวหน้าแผนกวิชาเทคโนโลยีธุรกิจดิจิทัล", department: "เทคโนโลยีธุรกิจดิจิทัล" },
    { id: 4, name: "นางมณีรัตน์ วงศ์วัฒนา", position: "อาจารย์ประจำแผนกวิชาการบัญชี", department: "การบัญชี" },
  ];

  const finalStaff = staffList.length > 0 ? staffList : fallbackStaff;

  // Group staff by department
  const departmentsList = ["ผู้บริหาร", "เทคโนโลยีธุรกิจดิจิทัล", "การบัญชี", "การตลาด", "การจัดการสำนักงาน"];

  const groupedStaff = finalStaff.reduce((acc, member) => {
    const dept = member.department || "ทั่วไป";
    if (!acc[dept]) {
      acc[dept] = [];
    }
    acc[dept].push(member);
    return acc;
  }, {});

  return (
    <div className="bg-slate-50 text-slate-800 pb-16 min-h-screen">
      {/* Header Banner */}
      <header className="relative bg-gradient-to-r from-red-800 to-red-950 text-white py-20 overflow-hidden shadow-md">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_120%,rgba(251,191,36,0.12),transparent)]" />
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10 text-center sm:text-left">
          <span className="mb-3 inline-flex rounded-full bg-amber-500/20 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-amber-300 backdrop-blur">
            DIRECTORY
          </span>
          <h1 className="text-3xl font-extrabold sm:text-5xl tracking-tight leading-tight">
            บุคลากรของวิทยาลัย
          </h1>
          <p className="mt-4 max-w-3xl text-base sm:text-lg text-orange-100/90 font-light leading-relaxed">
            ทำเนียบผู้บริหาร คณาจารย์ และเจ้าหน้าที่ผู้ดูแลสนับสนุนระบบการจัดการศึกษาของวิทยาลัยพณิชยการธนบุรี
          </p>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 space-y-16">

        {/* Render Executive Section first (ผู้บริหาร) */}
        {groupedStaff["ผู้บริหาร"] && groupedStaff["ผู้บริหาร"].length > 0 && (
          <section className="space-y-8">
            <div className="text-center max-w-2xl mx-auto">
              <h2 className="text-2xl font-extrabold text-slate-900 sm:text-3xl border-b-2 border-red-700 pb-3 inline-block">
                คณะผู้บริหารวิทยาลัย
              </h2>
            </div>

            <div className="flex flex-wrap justify-center gap-8">
              {groupedStaff["ผู้บริหาร"].map((member) => (
                <div
                  key={member.id}
                  className="bg-white rounded-[2.5rem] border border-slate-200 p-8 shadow-sm flex flex-col items-center text-center w-full max-w-sm transition duration-300 hover:shadow-xl hover:border-amber-400 group"
                >
                  {/* Photo Profile */}
                  <div className="w-32 h-32 rounded-full border-4 border-amber-100 overflow-hidden bg-slate-100 mb-6 flex items-center justify-center relative group-hover:border-amber-400 transition duration-300">
                    {member.photo_url ? (
                      <img
                        src={member.photo_url}
                        alt={member.name}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <User className="w-16 h-16 text-slate-400" />
                    )}
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 group-hover:text-red-700 transition">
                    {member.name}
                  </h3>
                  <p className="text-sm font-semibold text-amber-600 mt-2">{member.position}</p>
                  <p className="text-xs text-slate-500 mt-1 font-light">{member.department}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Render Academic Departments staff */}
        {departmentsList.slice(1).map((dept) => {
          const members = groupedStaff[dept] || [];
          if (members.length === 0) return null;
          return (
            <section key={dept} className="space-y-8 pt-8 border-t border-slate-200">
              <div className="text-left">
                <h2 className="text-2xl font-extrabold text-slate-900 sm:text-3xl">
                  แผนกวิชา{dept}
                </h2>
                <p className="text-slate-500 font-light text-xs sm:text-sm mt-1">
                  รายชื่อคณาจารย์และบุคลากรประจำสาขาวิชา
                </p>
              </div>

              <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                {members.map((member) => (
                  <div
                    key={member.id}
                    className="bg-white rounded-3xl border border-slate-200/80 p-6 shadow-sm flex flex-col items-center text-center transition duration-300 hover:shadow-lg hover:border-red-300 group"
                  >
                    <div className="w-24 h-24 rounded-full border-2 border-red-50 overflow-hidden bg-slate-100 mb-4 flex items-center justify-center relative group-hover:border-red-600 transition duration-300">
                      {member.photo_url ? (
                        <img
                          src={member.photo_url}
                          alt={member.name}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <User className="w-12 h-12 text-slate-400" />
                      )}
                    </div>
                    <h3 className="text-base font-bold text-slate-900 group-hover:text-red-700 transition">
                      {member.name}
                    </h3>
                    <p className="text-xs text-slate-500 mt-1 font-light leading-relaxed">{member.position}</p>
                  </div>
                ))}
              </div>
            </section>
          );
        })}

      </main>
    </div>
  );
}
