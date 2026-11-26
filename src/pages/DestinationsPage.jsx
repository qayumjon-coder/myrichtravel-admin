import { useEffect, useState } from "react";
import { Plus, Pencil, Trash2 } from "lucide-react";
import { adminApi } from "../api/adminApi";
import { ModalDialog } from "../components/ModalDialog";
import { ImageUploader } from "../components/ImageUploader";

const emptyForm = {
  slug: "",
  mainImage: "",
  tourCount: 0,
  order: 0,
  uzName: "",
  ruName: "",
  enName: "",
};

export function DestinationsPage() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editId, setEditId] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  const load = () => {
    setLoading(true);
    adminApi
      .getDestinations()
      .then((res) => setItems(res.destinations || []))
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
      slug: item.slug || "",
      mainImage: item.mainImage || "",
      tourCount: item.tourCount || 0,
      order: item.order || 0,
      uzName: item.uz?.name || "",
      ruName: item.ru?.name || "",
      enName: item.en?.name || "",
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
        slug: form.slug,
        mainImage: form.mainImage || null,
        tourCount: Number(form.tourCount) || 0,
        order: Number(form.order) || 0,
        uz: { name: form.uzName },
        ...(form.ruName ? { ru: { name: form.ruName } } : {}),
        ...(form.enName ? { en: { name: form.enName } } : {}),
      };

      if (editId) await adminApi.updateDestination(editId, payload);
      else await adminApi.createDestination(payload);

      setModalOpen(false);
      load();
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm("Ushbu yo'nalishni o'chirishga ishonchingiz komilmi?")) return;
    await adminApi.deleteDestination(id);
    load();
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-slate-900">Yo'nalishlar</h1>
        <button
          type="button"
          onClick={openCreate}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 text-white text-sm font-semibold hover:bg-teal-800 cursor-pointer"
        >
          <Plus className="h-4 w-4" />
          Qo'shish
        </button>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-50 text-xs uppercase text-slate-500 border-b border-slate-200">
              <tr>
                <th className="py-3.5 px-4">Rasm</th>
                <th className="py-3.5 px-4">Nomi (UZ / RU / EN)</th>
                <th className="py-3.5 px-4">Slug</th>
                <th className="py-3.5 px-4">Turlar soni</th>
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
                items.map((item) => (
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
                      <div className="text-xs text-slate-500">
                        {item.ru?.name} • {item.en?.name}
                      </div>
                    </td>
                    <td className="py-3 px-4 text-slate-600">{item.slug}</td>
                    <td className="py-3 px-4 text-slate-600">{item.tourCount}</td>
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
        title={editId ? "Yo'nalishni tahrirlash" : "Yangi yo'nalish"}
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          {error && <div className="p-3 rounded-xl bg-red-50 text-red-700 text-sm">{error}</div>}
          <ImageUploader
            value={form.mainImage}
            onChange={(url) => setForm({ ...form, mainImage: url })}
            label="Asosiy rasm"
          />
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block text-xs font-semibold mb-1">Slug *</label>
              <input
                type="text"
                required
                value={form.slug}
                onChange={(e) => setForm({ ...form, slug: e.target.value })}
                placeholder="dubai"
                className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Turlar soni</label>
              <input
                type="number"
                value={form.tourCount}
                onChange={(e) => setForm({ ...form, tourCount: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Tartib (Order)</label>
              <input
                type="number"
                value={form.order}
                onChange={(e) => setForm({ ...form, order: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block text-xs font-semibold mb-1">Nomi (UZ) *</label>
              <input
                type="text"
                required
                value={form.uzName}
                onChange={(e) => setForm({ ...form, uzName: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Nomi (RU)</label>
              <input
                type="text"
                value={form.ruName}
                onChange={(e) => setForm({ ...form, ruName: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Nomi (EN)</label>
              <input
                type="text"
                value={form.enName}
                onChange={(e) => setForm({ ...form, enName: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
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
