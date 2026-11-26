import { useEffect, useState } from "react";
import { Plus, Pencil, Trash2 } from "lucide-react";
import { adminApi } from "../api/adminApi";
import { ModalDialog } from "../components/ModalDialog";
import { ImageUploader } from "../components/ImageUploader";

const emptyForm = { image: "", stars: 4, location: "", order: 0, uzName: "", ruName: "", enName: "" };

export function HotelsPage() {
  const [items, setItems] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [editId, setEditId] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  const load = () => adminApi.getHotels().then((res) => setItems(res.hotels || []));
  useEffect(() => { load(); }, []);

  const openCreate = () => { setEditId(null); setForm(emptyForm); setError(""); setModalOpen(true); };
  const openEdit = (item) => {
    setEditId(item.id);
    setForm({
      image: item.image || "",
      stars: item.stars || 4,
      location: item.location || "",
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
        image: form.image || null,
        stars: Number(form.stars),
        location: form.location || null,
        order: Number(form.order) || 0,
        uz: { name: form.uzName },
        ...(form.ruName ? { ru: { name: form.ruName } } : {}),
        ...(form.enName ? { en: { name: form.enName } } : {}),
      };
      if (editId) await adminApi.updateHotel(editId, payload);
      else await adminApi.createHotel(payload);
      setModalOpen(false);
      load();
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-slate-900">Mehmonxonalar</h1>
        <button type="button" onClick={openCreate} className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 text-white text-sm font-semibold hover:bg-teal-800 cursor-pointer">
          <Plus className="h-4 w-4" /> Qo'shish
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {items.map((item) => (
          <div key={item.id} className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs flex flex-col">
            <img src={item.image} alt="" onError={(e) => (e.currentTarget.style.background = "#e2e8f0")} className="h-40 w-full object-cover bg-slate-100" />
            <div className="p-4 flex-1 flex items-center justify-between">
              <div>
                <h3 className="font-bold text-slate-900">{item.uz?.name}</h3>
                <p className="text-xs text-slate-500">{item.location} • {item.stars}★</p>
              </div>
              <div className="flex gap-1">
                <button type="button" onClick={() => openEdit(item)} className="p-2 rounded-lg text-slate-600 hover:bg-slate-100 cursor-pointer"><Pencil className="h-4 w-4" /></button>
                <button type="button" onClick={() => { if (confirm("O'chirilsinmi?")) adminApi.deleteHotel(item.id).then(load); }} className="p-2 rounded-lg text-red-600 hover:bg-red-50 cursor-pointer"><Trash2 className="h-4 w-4" /></button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <ModalDialog isOpen={modalOpen} onClose={() => setModalOpen(false)} title={editId ? "Mehmonxonani tahrirlash" : "Yangi mehmonxona"}>
        <form onSubmit={handleSubmit} className="space-y-4">
          {error && <div className="p-3 rounded-xl bg-red-50 text-red-700 text-sm">{error}</div>}
          <ImageUploader value={form.image} onChange={(url) => setForm({ ...form, image: url })} />
          <div className="grid grid-cols-2 gap-3">
            <input type="text" placeholder="Manzil (masalan: Khiva)" value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} className="px-3 py-2 rounded-xl border border-slate-300 text-sm" />
            <input type="number" min={1} max={5} placeholder="Yulduz (1-5)" value={form.stars} onChange={(e) => setForm({ ...form, stars: e.target.value })} className="px-3 py-2 rounded-xl border border-slate-300 text-sm" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <input type="text" required placeholder="Nomi (UZ) *" value={form.uzName} onChange={(e) => setForm({ ...form, uzName: e.target.value })} className="px-3 py-2 rounded-xl border border-slate-300 text-sm" />
            <input type="text" placeholder="Nomi (RU)" value={form.ruName} onChange={(e) => setForm({ ...form, ruName: e.target.value })} className="px-3 py-2 rounded-xl border border-slate-300 text-sm" />
            <input type="text" placeholder="Nomi (EN)" value={form.enName} onChange={(e) => setForm({ ...form, enName: e.target.value })} className="px-3 py-2 rounded-xl border border-slate-300 text-sm" />
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button type="button" onClick={() => setModalOpen(false)} className="px-4 py-2 rounded-xl border border-slate-300 text-sm cursor-pointer">Bekor qilish</button>
            <button type="submit" disabled={saving} className="px-5 py-2 rounded-xl bg-slate-900 text-white text-sm font-semibold cursor-pointer">{saving ? "Saqlanmoqda..." : "Saqlash"}</button>
          </div>
        </form>
      </ModalDialog>
    </div>
  );
}
