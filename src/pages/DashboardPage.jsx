import { useEffect, useState } from "react";
import { Map, Compass, CalendarCheck, Mail, Briefcase, Building2 } from "lucide-react";
import { adminApi } from "../api/adminApi";

export function DashboardPage() {
  const [stats, setStats] = useState({
    destinations: 0,
    tours: 0,
    hotels: 0,
    bookings: 0,
    contacts: 0,
    vacancies: 0,
  });
  const [recentBookings, setRecentBookings] = useState([]);

  useEffect(() => {
    Promise.allSettled([
      adminApi.getDestinations(),
      adminApi.getTours(),
      adminApi.getHotels(),
      adminApi.getBookings(),
      adminApi.getContacts(),
      adminApi.getVacancies(),
    ]).then(([d, t, h, b, c, v]) => {
      setStats({
        destinations: d.status === "fulfilled" ? (d.value.destinations?.length || 0) : 0,
        tours: t.status === "fulfilled" ? (t.value.meta?.total ?? t.value.tours?.length ?? 0) : 0,
        hotels: h.status === "fulfilled" ? (h.value.hotels?.length || 0) : 0,
        bookings: b.status === "fulfilled" ? (b.value.meta?.total ?? b.value.bookings?.length ?? 0) : 0,
        contacts: c.status === "fulfilled" ? (c.value.meta?.total ?? c.value.contacts?.length ?? 0) : 0,
        vacancies: v.status === "fulfilled" ? (v.value.meta?.total ?? v.value.vacancies?.length ?? 0) : 0,
      });
      if (b.status === "fulfilled") {
        setRecentBookings((b.value.bookings || []).slice(0, 5));
      }
    });
  }, []);

  const cards = [
    { label: "Yo'nalishlar", value: stats.destinations, icon: Compass, color: "bg-teal-50 text-teal-700" },
    { label: "Turlar", value: stats.tours, icon: Map, color: "bg-amber-50 text-amber-600" },
    { label: "Mehmonxonalar", value: stats.hotels, icon: Building2, color: "bg-indigo-50 text-indigo-600" },
    { label: "Bronlar", value: stats.bookings, icon: CalendarCheck, color: "bg-emerald-50 text-emerald-600" },
    { label: "Murojaatlar", value: stats.contacts, icon: Mail, color: "bg-sky-50 text-sky-600" },
    { label: "Vakansiyalar", value: stats.vacancies, icon: Briefcase, color: "bg-purple-50 text-purple-600" },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Umumiy ko'rsatkichlar</h1>
        <p className="text-sm text-slate-500 mt-1">Sayt ma'lumotlari va kelgan arizalar holati</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {cards.map((c) => {
          const Icon = c.icon;
          return (
            <div key={c.label} className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs">
              <div className={`h-10 w-10 rounded-xl flex items-center justify-center mb-3 ${c.color}`}>
                <Icon className="h-5 w-5" />
              </div>
              <div className="text-2xl font-bold text-slate-900">{c.value}</div>
              <div className="text-xs font-medium text-slate-500 mt-1">{c.label}</div>
            </div>
          );
        })}
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs">
        <h2 className="text-lg font-bold text-slate-900 mb-4">Oxirgi bronlar</h2>
        {recentBookings.length === 0 ? (
          <p className="text-sm text-slate-500">Hozircha bronlar kelib tushmagan.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="text-xs uppercase text-slate-500 border-b border-slate-200">
                <tr>
                  <th className="py-3 pr-4">Mijoz</th>
                  <th className="py-3 pr-4">Telefon</th>
                  <th className="py-3 pr-4">Chipta soni</th>
                  <th className="py-3">Sana</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {recentBookings.map((b) => (
                  <tr key={b.id}>
                    <td className="py-3 pr-4 font-medium text-slate-900">{b.fullName}</td>
                    <td className="py-3 pr-4 text-slate-600">{b.phone}</td>
                    <td className="py-3 pr-4 text-slate-600">{b.ticketCount} ta</td>
                    <td className="py-3 text-slate-500">
                      {new Date(b.createdAt).toLocaleDateString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
