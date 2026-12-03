import { useEffect, useState } from "react";
import { Trash2, FileText } from "lucide-react";
import { adminApi } from "../api/adminApi";

export function BookingsPage() {
  const [items, setItems] = useState([]);
  const load = () => adminApi.getBookings().then((res) => setItems(res.bookings || []));
  useEffect(() => { load(); }, []);

  const handleStatusChange = async (id, status) => {
    await adminApi.updateBooking(id, { status });
    load();
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-slate-900">Bronlar (Buyurtmalar)</h1>
      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-50 text-xs uppercase text-slate-500 border-b border-slate-200">
              <tr>
                <th className="py-3.5 px-4">Mijoz</th>
                <th className="py-3.5 px-4">Telefon</th>
                <th className="py-3.5 px-4">Chipta</th>
                <th className="py-3.5 px-4">Holat</th>
                <th className="py-3.5 px-4">Sana</th>
                <th className="py-3.5 px-4 text-right">Amal</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {items.map((item) => (
                <tr key={item.id}>
                  <td className="py-3 px-4 font-medium text-slate-900">{item.fullName}</td>
                  <td className="py-3 px-4 text-slate-600">{item.phone}</td>
                  <td className="py-3 px-4 text-slate-600">{item.ticketCount}</td>
                  <td className="py-3 px-4">
                    <select
                      value={item.status || "PENDING"}
                      onChange={(e) => handleStatusChange(item.id, e.target.value)}
                      className={`px-2.5 py-1 rounded-lg text-xs font-bold border cursor-pointer ${
                        item.status === "CONFIRMED"
                          ? "bg-emerald-50 text-[#0b5d46] border-emerald-200"
                          : item.status === "CANCELLED"
                          ? "bg-red-50 text-red-700 border-red-200"
                          : "bg-amber-50 text-amber-800 border-amber-200"
                      }`}
                    >
                      <option value="PENDING">Kutilmoqda</option>
                      <option value="CONFIRMED">Tasdiqlandi</option>
                      <option value="CANCELLED">Bekor qilindi</option>
                    </select>
                  </td>
                  <td className="py-3 px-4 text-slate-500">{new Date(item.createdAt).toLocaleDateString()}</td>
                  <td className="py-3 px-4 text-right">
                    <button type="button" onClick={() => { if (confirm("O'chirilsinmi?")) adminApi.deleteBooking(item.id).then(load); }} className="p-2 rounded-lg text-red-600 hover:bg-red-50 cursor-pointer">
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export function ContactsPage() {
  const [items, setItems] = useState([]);
  const load = () => adminApi.getContacts().then((res) => setItems(res.contacts || []));
  useEffect(() => { load(); }, []);

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-slate-900">Murojaatlar</h1>
      <div className="space-y-3">
        {items.map((item) => (
          <div key={item.id} className="bg-white rounded-2xl border border-slate-200 p-5 flex justify-between gap-4 shadow-xs">
            <div>
              <div className="font-bold text-slate-900">{item.fullName}</div>
              <div className="text-xs text-slate-500 mt-0.5">{item.phone} • {item.email}</div>
              <p className="text-sm text-slate-700 mt-2">{item.message}</p>
            </div>
            <button type="button" onClick={() => { if (confirm("O'chirilsinmi?")) adminApi.deleteContact(item.id).then(load); }} className="p-2 h-fit rounded-lg text-red-600 hover:bg-red-50 cursor-pointer">
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export function VacanciesPage() {
  const [items, setItems] = useState([]);
  const load = () => adminApi.getVacancies().then((res) => setItems(res.vacancies || []));
  useEffect(() => { load(); }, []);

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-slate-900">Vakansiyalar (Arizalar)</h1>
      <div className="space-y-3">
        {items.map((item) => (
          <div key={item.id} className="bg-white rounded-2xl border border-slate-200 p-5 flex justify-between gap-4 shadow-xs">
            <div>
              <div className="font-bold text-slate-900">{item.fullName} — <span className="text-teal-700">{item.specialization}</span></div>
              <div className="text-xs text-slate-500 mt-0.5">{item.phone} {item.additionalPhone ? `/ ${item.additionalPhone}` : ""}</div>
              {item.resume && (
                <a href={item.resume} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-600 hover:underline mt-2">
                  <FileText className="h-3.5 w-3.5" /> Rezyumeni ko'rish
                </a>
              )}
            </div>
            <button type="button" onClick={() => { if (confirm("O'chirilsinmi?")) adminApi.deleteVacancy(item.id).then(load); }} className="p-2 h-fit rounded-lg text-red-600 hover:bg-red-50 cursor-pointer">
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
