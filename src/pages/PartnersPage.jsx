import { useEffect, useState } from "react";
import { Plus, Pencil, Trash2 } from "lucide-react";
import { adminApi } from "../api/adminApi";
import { ModalDialog } from "../components/ModalDialog";
import { ImageUploader } from "../components/ImageUploader";

const emptyForm = { name: "", logo: "", url: "", order: 0 };

export function PartnersPage() {
  const [items, setItems] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [editId, setEditId] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);

  const load = () => adminApi.getPartners().then((res) => setItems(res.partners || []));
  useEffect(() => { load(); }, []);

  const openCreate = () => { setEditId(null); setForm(emptyForm); setModalOpen(true); };
  const openEdit = (item) => {
    setEditId(item.id);
    setForm({ name: item.name, logo: item.logo || "", url: item.url || "", order: item.order || 0 });
    setModalOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const payload = { ...form, logo: form.logo || null, url: form.url || null, order: Number(form.order) || 0 };
      if (editId) await adminApi.updatePartner(editId, payload);
      else await adminApi.createPartner(payload);
      setModalOpen(false);
      load();
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-slate-900">Hamkorlar</h1>
        <button type="button" onClick={openCreate} className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 text-white text-sm font-semibold cursor-pointer">
          <Plus className="h-4 w-4" /> Qo'shish
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {items.map((item) => (
          <div key={item.id} className="bg-white rounded-2xl border border-slate-200 p-4 flex items-center justify-between shadow-xs">
            <span className="font-semibold text-slate-900">{item.name}</span>
            <div className="flex gap-1">
              <button type="button" onClick={() => openEdit(item)} className="p-2 rounded-lg text-slate-600 hover:bg-slate-100 cursor-pointer"><Pencil className="h-4 w-4" /></button>
              <button type="button" onClick={() => { if (confirm("O'chirilsinmi?")) adminApi.deletePartner(item.id).then(load); }} className="p-2 rounded-lg text-red-600 hover:bg-red-50 cursor-pointer"><Trash2 className="h-4 w-4" /></button>
            </div>
          </div>
        ))}
      </div>

      <ModalDialog isOpen={modalOpen} onClose={() => setModalOpen(false)} title={editId ? "Tahrirlash" : "Yangi hamkor"}>
        <form onSubmit={handleSubmit} className="space-y-4">
          <ImageUploader value={form.logo} onChange={(url) => setForm({ ...form, logo: url })} label="Logo" />
          <input type="text" required placeholder="Hamkor nomi *" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm" />
          <input type="url" placeholder="Sayt havolasi (ixtiyoriy)" value={form.url} onChange={(e) => setForm({ ...form, url: e.target.value })} className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm" />
          <div className="flex justify-end gap-2 pt-2">
            <button type="button" onClick={() => setModalOpen(false)} className="px-4 py-2 rounded-xl border border-slate-300 text-sm cursor-pointer">Bekor qilish</button>
            <button type="submit" disabled={saving} className="px-5 py-2 rounded-xl bg-slate-900 text-white text-sm font-semibold cursor-pointer">{saving ? "Saqlanmoqda..." : "Saqlash"}</button>
          </div>
        </form>
      </ModalDialog>
    </div>
  );
}
