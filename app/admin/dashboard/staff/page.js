"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { supabase } from "../../../../lib/supabase";
import {
  Users,
  Plus,
  Search,
  Edit2,
  Trash2,
  User,
  AlertTriangle,
  Briefcase,
} from "lucide-react";

export default function AdminStaffPage() {
  const [staff, setStaff] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [deleteId, setDeleteId] = useState(null);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    fetchStaff();
  }, []);

  async function fetchStaff() {
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from("staff")
        .select("*")
        .order("id", { ascending: true });

      if (error) throw error;
      setStaff(data || []);
    } catch (err) {
      console.error("Error fetching staff:", err);
    } finally {
      setLoading(false);
    }
  }

  async function handleDelete(id) {
    try {
      setDeleting(true);
      const { error } = await supabase.from("staff").delete().eq("id", id);
      if (error) throw error;
      setStaff(staff.filter((item) => item.id !== id));
      setDeleteId(null);
    } catch (err) {
      console.error("Error deleting staff:", err);
      alert("ไม่สามารถลบข้อมูลบุคลากรได้ กรุณาลองใหม่อีกครั้ง");
    } finally {
      setDeleting(false);
    }
  }

  const filteredStaff = staff.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase()) ||
    item.position.toLowerCase().includes(search.toLowerCase()) ||
    (item.department && item.department.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-white flex items-center gap-2">
            <Users className="h-6 w-6 text-amber-500" /> จัดการบุคลากร
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            จัดการทำเนียบผู้บริหาร คณาจารย์ และเจ้าหน้าที่ของวิทยาลัย
          </p>
        </div>
        <Link
          href="/admin/dashboard/staff/new"
          className="inline-flex items-center gap-2 rounded-2xl bg-amber-500 hover:bg-amber-400 text-red-950 px-5 py-3 text-sm font-bold shadow transition"
        >
          <Plus className="h-4 w-4" /> เพิ่มบุคลากรใหม่
        </Link>
      </div>

      {/* Search Bar */}
      <div className="relative group">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-500 group-focus-within:text-amber-500 transition" />
        <input
          type="text"
          placeholder="ค้นหาชื่อ ตำแหน่ง หรือแผนกวิชา..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full pl-12 pr-4 py-3 rounded-2xl border border-slate-800 bg-slate-900 text-sm text-white placeholder-slate-600 outline-none focus:border-amber-500/60 focus:ring-2 focus:ring-amber-500/20 transition"
        />
      </div>

      {/* Staff Table/List */}
      <div className="rounded-3xl border border-slate-800 bg-slate-900 overflow-hidden">
        {loading ? (
          <div className="py-20 text-center text-slate-500 text-sm">
            กำลังโหลดข้อมูลบุคลากร...
          </div>
        ) : filteredStaff.length === 0 ? (
          <div className="py-20 text-center text-slate-500 text-sm">
            ไม่พบข้อมูลบุคลากร
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="border-b border-slate-800 text-xs font-semibold text-slate-400 uppercase tracking-wider bg-slate-900/50">
                  <th className="px-6 py-4">บุคลากร</th>
                  <th className="px-6 py-4">ตำแหน่ง</th>
                  <th className="px-6 py-4">แผนก / ฝ่าย</th>
                  <th className="px-6 py-4 text-right">จัดการ</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800">
                {filteredStaff.map((item) => (
                  <tr key={item.id} className="hover:bg-slate-800/20 transition text-sm">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        {item.photo_url ? (
                          <img
                            src={item.photo_url}
                            alt=""
                            className="h-10 w-10 object-cover rounded-full bg-slate-800 shrink-0 border border-slate-700"
                          />
                        ) : (
                          <div className="h-10 w-10 bg-slate-800 rounded-full flex items-center justify-center text-slate-600 shrink-0 border border-slate-700">
                            <User className="h-5 w-5" />
                          </div>
                        )}
                        <span className="font-medium text-slate-200">
                          {item.name}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-slate-300">
                      {item.position}
                    </td>
                    <td className="px-6 py-4">
                      <span className="inline-flex items-center gap-1 rounded-full bg-slate-800 px-2.5 py-1 text-xs font-medium text-slate-400 border border-slate-750">
                        <Briefcase className="h-3 w-3" /> {item.department || "ทั่วไป"}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right whitespace-nowrap">
                      <div className="flex items-center justify-end gap-2">
                        <Link
                          href={`/admin/dashboard/staff/${item.id}`}
                          className="p-2 text-slate-400 hover:text-amber-400 hover:bg-slate-800 rounded-xl transition"
                          title="แก้ไข"
                        >
                          <Edit2 className="h-4 w-4" />
                        </Link>
                        <button
                          onClick={() => setDeleteId(item.id)}
                          className="p-2 text-slate-400 hover:text-red-400 hover:bg-slate-800 rounded-xl transition"
                          title="ลบ"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Delete Confirmation Modal */}
      {deleteId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in">
          <div className="w-full max-w-md rounded-3xl border border-slate-800 bg-slate-900 p-6 shadow-2xl space-y-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-red-500/10 text-red-500">
              <AlertTriangle className="h-6 w-6" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white">ยืนยันการลบข้อมูลบุคลากร?</h3>
              <p className="text-sm text-slate-400 mt-1">
                การดำเนินการนี้จะไม่สามารถย้อนกลับได้ ข้อมูลบุคลากรจะถูกลบถาวร
              </p>
            </div>
            <div className="flex items-center gap-3 pt-2">
              <button
                onClick={() => setDeleteId(null)}
                disabled={deleting}
                className="flex-1 rounded-2xl border border-slate-800 bg-transparent py-3 text-sm font-semibold text-slate-300 hover:bg-slate-800 transition disabled:opacity-50"
              >
                ยกเลิก
              </button>
              <button
                onClick={() => handleDelete(deleteId)}
                disabled={deleting}
                className="flex-1 rounded-2xl bg-red-600 py-3 text-sm font-semibold text-white hover:bg-red-500 transition disabled:opacity-50"
              >
                {deleting ? "กำลังลบ..." : "ยืนยันการลบ"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
