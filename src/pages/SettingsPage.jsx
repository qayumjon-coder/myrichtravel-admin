import { useEffect, useState } from "react";
import { Save, CheckCircle2 } from "lucide-react";
import { adminApi } from "../api/adminApi";

export function SettingsPage() {
  const [form, setForm] = useState({
    phone: "",
    email: "",
    addressUz: "",
    addressRu: "",
    addressEn: "",
    telegramUrl: "",
    instagramUrl: "",
    yearsExp: "",
    toursCount: "",
    clientsCount: "",
    partnersCount: "",
  });
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    adminApi.getSettings().then((res) => {
      if (res.settings) setForm((prev) => ({ ...prev, ...res.settings }));
    });
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setSaved(false);
    try {
      await adminApi.updateSettings(form);
      setSaved(true);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6 max-w-3xl">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Sayt Sozlamalari</h1>
        <p className="text-sm text-slate-500 mt-1">
          Aloqa ma'lumotlari va bosh sahifa statistika raqamlarini boshqarish
        </p>
      </div>

      <form onSubmit={handleSubmit} className="bg-white rounded-2xl border border-slate-200 p-6 space-y-5 shadow-xs">
        {saved && (
          <div className="p-3 rounded-xl bg-emerald-50 text-[#0b5d46] text-sm font-medium flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4" />
            Sozlamalar saqlandi!
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Telefon</label>
            <input type="text" value={form.phone || ""} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm" />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Email</label>
            <input type="email" value={form.email || ""} onChange={(e) => setForm({ ...form, email: e.target.value })} className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm" />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Telegram URL</label>
            <input type="url" value={form.telegramUrl || ""} onChange={(e) => setForm({ ...form, telegramUrl: e.target.value })} className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm" />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Instagram URL</label>
            <input type="url" value={form.instagramUrl || ""} onChange={(e) => setForm({ ...form, instagramUrl: e.target.value })} className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm" />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-3 border-t border-slate-100">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Manzil (UZ)</label>
            <input type="text" value={form.addressUz || ""} onChange={(e) => setForm({ ...form, addressUz: e.target.value })} className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm" />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Manzil (RU)</label>
            <input type="text" value={form.addressRu || ""} onChange={(e) => setForm({ ...form, addressRu: e.target.value })} className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm" />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Manzil (EN)</label>
            <input type="text" value={form.addressEn || ""} onChange={(e) => setForm({ ...form, addressEn: e.target.value })} className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm" />
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-3 border-t border-slate-100">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Tajriba</label>
            <input type="text" value={form.yearsExp || ""} onChange={(e) => setForm({ ...form, yearsExp: e.target.value })} className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm" />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Turlar soni</label>
            <input type="text" value={form.toursCount || ""} onChange={(e) => setForm({ ...form, toursCount: e.target.value })} className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm" />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Mijozlar</label>
            <input type="text" value={form.clientsCount || ""} onChange={(e) => setForm({ ...form, clientsCount: e.target.value })} className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm" />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Hamkorlar</label>
            <input type="text" value={form.partnersCount || ""} onChange={(e) => setForm({ ...form, partnersCount: e.target.value })} className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm" />
          </div>
        </div>

        <button
          type="submit"
          disabled={saving}
          className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-[#0b5d46] text-white text-sm font-semibold hover:bg-[#074231] cursor-pointer"
        >
          <Save className="h-4 w-4" />
          {saving ? "Saqlanmoqda..." : "Saqlash"}
        </button>
      </form>
    </div>
  );
}
