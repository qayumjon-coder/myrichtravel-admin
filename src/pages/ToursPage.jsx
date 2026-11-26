import { useEffect, useState } from "react";
import { Plus, Pencil, Trash2 } from "lucide-react";
import { adminApi } from "../api/adminApi";
import { ModalDialog } from "../components/ModalDialog";
import { ImageUploader } from "../components/ImageUploader";

const emptyForm = {
  images: [],
  destinationId: "",
  price: "",
  duration: "",
  season: "",
  maxPeople: "",
  location: "",
  hasTicket: true,
  isUzTour: false,
  uzName: "",
  uzDesc: "",
  ruName: "",
  ruDesc: "",
  enName: "",
  enDesc: "",
};

export function ToursPage() {
  const [tours, setTours] = useState([]);
  const [destinations, setDestinations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editId, setEditId] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  const load = () => {
    setLoading(true);
    Promise.all([adminApi.getTours(), adminApi.getDestinations()])
      .then(([tRes, dRes]) => {
        setTours(tRes.tours || []);
        setDestinations(dRes.destinations || []);
      })
      .finally(() => setLoading(false));
  };

  useEffect(load, []);

  const openCreate = () => {
    setEditId(null);
    setForm(emptyForm);
    setError("");
    setModalOpen(true);
  };

  const openEdit = (item) => {
    setEditId(item.id);
    setForm({
      images: item.images || [],
      destinationId: item.destinationId || "",
      price: item.price || "",
      duration: item.duration || "",
      season: item.season || "",
      maxPeople: item.maxPeople || "",
      location: item.location || "",
      hasTicket: Boolean(item.hasTicket),
      isUzTour: Boolean(item.isUzTour),
      uzName: item.uz?.name || "",
      uzDesc: item.uz?.description || "",
      ruName: item.ru?.name || "",
      ruDesc: item.ru?.description || "",
      enName: item.en?.name || "",
      enDesc: item.en?.description || "",
    });
    setError("");
    setModalOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError("");
    try {
      const payload = {
        images: form.images,
        mainImage: form.images[0] || null,
        destinationId: form.destinationId || null,
        price: form.price || null,
        duration: form.duration || null,
        season: form.season || null,
        maxPeople: form.maxPeople || null,
        location: form.location || null,
        hasTicket: form.hasTicket,
        isUzTour: form.isUzTour,
        uz: { name: form.uzName, description: form.uzDesc || null },
        ...(form.ruName ? { ru: { name: form.ruName, description: form.ruDesc || null } } : {}),
        ...(form.enName ? { en: { name: form.enName, description: form.enDesc || null } } : {}),
      };

      if (editId) await adminApi.updateTour(editId, payload);
      else await adminApi.createTour(payload);

      setModalOpen(false);
      load();
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm("Ushbu turni o'chirishga ishonchingiz komilmi?")) return;
    await adminApi.deleteTour(id);
    load();
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-slate-900">Turlar</h1>
        <button
          type="button"
          onClick={openCreate}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 text-white text-sm font-semibold hover:bg-teal-800 cursor-pointer"
        >
          <Plus className="h-4 w-4" />
          Yangi tur
        </button>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-50 text-xs uppercase text-slate-500 border-b border-slate-200">
              <tr>
                <th className="py-3.5 px-4">Rasm</th>
                <th className="py-3.5 px-4">Nomi</th>
                <th className="py-3.5 px-4">Turi / Yo'nalish</th>
                <th className="py-3.5 px-4">Narxi</th>
                <th className="py-3.5 px-4 text-right">Amallar</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {loading ? (
                <tr>
                  <td colSpan={5} className="py-8 text-center text-slate-500">
                    Yuklanmoqda...
                  </td>
                </tr>
              ) : (
                tours.map((item) => (
                  <tr key={item.id} className="hover:bg-slate-50/60">
                    <td className="py-3 px-4">
                      <img
                        src={item.mainImage}
                        alt=""
                        onError={(e) => (e.currentTarget.style.display = "none")}
                        className="h-12 w-16 rounded-lg object-cover bg-slate-200"
                      />
                    </td>
                    <td className="py-3 px-4 font-medium text-slate-900">
                      <div>{item.uz?.name}</div>
                      <div className="text-xs text-slate-500">{item.duration}</div>
                    </td>
                    <td className="py-3 px-4">
                      {item.isUzTour ? (
                        <span className="px-2.5 py-1 rounded-full bg-teal-50 text-teal-700 text-xs font-semibold">
                          O'zbekiston
                        </span>
                      ) : (
                        <span className="text-slate-600">
                          {item.destination?.uz?.name || "Xorijiy"}
                        </span>
                      )}
                    </td>
                    <td className="py-3 px-4 font-semibold text-amber-600">{item.price || "—"}</td>
                    <td className="py-3 px-4 text-right space-x-2">
                      <button
                        type="button"
                        onClick={() => openEdit(item)}
                        className="p-2 rounded-lg text-slate-600 hover:bg-slate-100 cursor-pointer"
                      >
                        <Pencil className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(item.id)}
                        className="p-2 rounded-lg text-red-600 hover:bg-red-50 cursor-pointer"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      <ModalDialog
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editId ? "Turni tahrirlash" : "Yangi tur qo'shish"}
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          {error && <div className="p-3 rounded-xl bg-red-50 text-red-700 text-sm">{error}</div>}
          <ImageUploader
            multiple
            value={form.images}
            onChange={(urls) => setForm({ ...form, images: urls })}
            label="Tur rasmlari (kamida 1 ta) *"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold mb-1">Yo'nalish</label>
              <select
                value={form.destinationId}
                onChange={(e) => setForm({ ...form, destinationId: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm bg-white"
              >
                <option value="">-- Tanlanmagan --</option>
                {destinations.map((d) => (
                  <option key={d.id} value={d.id}>
                    {d.uz?.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Narxi (masalan: $850 dan)</label>
              <input
                type="text"
                value={form.price}
                onChange={(e) => setForm({ ...form, price: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block text-xs font-semibold mb-1">Davomiyligi</label>
              <input
                type="text"
                value={form.duration}
                onChange={(e) => setForm({ ...form, duration: e.target.value })}
                placeholder="7 kun / 6 kecha"
                className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Mavsum</label>
              <input
                type="text"
                value={form.season}
                onChange={(e) => setForm({ ...form, season: e.target.value })}
                placeholder="Barcha mavsum"
                className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Guruh hajmi</label>
              <input
                type="text"
                value={form.maxPeople}
                onChange={(e) => setForm({ ...form, maxPeople: e.target.value })}
                placeholder="Cheklanmagan"
                className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
              />
            </div>
          </div>

          <div className="flex flex-wrap gap-6 py-1">
            <label className="inline-flex items-center gap-2 text-sm cursor-pointer">
              <input
                type="checkbox"
                checked={form.hasTicket}
                onChange={(e) => setForm({ ...form, hasTicket: e.target.checked })}
                className="rounded"
              />
              Aviachipta kiritilgan
            </label>
            <label className="inline-flex items-center gap-2 text-sm cursor-pointer">
              <input
                type="checkbox"
                checked={form.isUzTour}
                onChange={(e) => setForm({ ...form, isUzTour: e.target.checked })}
                className="rounded"
              />
              O'zbekiston ichi turi (UzTour)
            </label>
          </div>

          <div className="space-y-3 pt-2 border-t border-slate-200">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input
                type="text"
                required
                placeholder="Nomi (UZ) *"
                value={form.uzName}
                onChange={(e) => setForm({ ...form, uzName: e.target.value })}
                className="px-3 py-2 rounded-xl border border-slate-300 text-sm"
              />
              <input
                type="text"
                placeholder="Tavsif (UZ)"
                value={form.uzDesc}
                onChange={(e) => setForm({ ...form, uzDesc: e.target.value })}
                className="px-3 py-2 rounded-xl border border-slate-300 text-sm"
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input
                type="text"
                placeholder="Nomi (RU)"
                value={form.ruName}
                onChange={(e) => setForm({ ...form, ruName: e.target.value })}
                className="px-3 py-2 rounded-xl border border-slate-300 text-sm"
              />
              <input
                type="text"
                placeholder="Tavsif (RU)"
                value={form.ruDesc}
                onChange={(e) => setForm({ ...form, ruDesc: e.target.value })}
                className="px-3 py-2 rounded-xl border border-slate-300 text-sm"
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input
                type="text"
                placeholder="Nomi (EN)"
                value={form.enName}
                onChange={(e) => setForm({ ...form, enName: e.target.value })}
                className="px-3 py-2 rounded-xl border border-slate-300 text-sm"
              />
              <input
                type="text"
                placeholder="Tavsif (EN)"
                value={form.enDesc}
                onChange={(e) => setForm({ ...form, enDesc: e.target.value })}
                className="px-3 py-2 rounded-xl border border-slate-300 text-sm"
              />
            </div>
          </div>

          <div className="flex justify-end gap-2 pt-3">
            <button
              type="button"
              onClick={() => setModalOpen(false)}
              className="px-4 py-2 rounded-xl border border-slate-300 text-sm font-medium cursor-pointer"
            >
              Bekor qilish
            </button>
            <button
              type="submit"
              disabled={saving}
              className="px-5 py-2 rounded-xl bg-slate-900 text-white text-sm font-semibold hover:bg-teal-800 cursor-pointer"
            >
              {saving ? "Saqlanmoqda..." : "Saqlash"}
            </button>
          </div>
        </form>
      </ModalDialog>
    </div>
  );
}
