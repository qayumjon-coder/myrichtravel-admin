import { useEffect, useState } from "react";
import { Plus, Pencil, Trash2 } from "lucide-react";
import { adminApi } from "../api/adminApi";
import { ModalDialog } from "../components/ModalDialog";
import { ImageUploader } from "../components/ImageUploader";

const emptyForm = { fullName: "", image: "", order: 0, uzPos: "", ruPos: "", enPos: "" };

export function TeamPage() {
  const [items, setItems] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [editId, setEditId] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  const load = () => adminApi.getTeam().then((res) => setItems(res.team || []));
  useEffect(() => { load(); }, []);

  const openCreate = () => { setEditId(null); setForm(emptyForm); setError(""); setModalOpen(true); };
  const openEdit = (item) => {
    setEditId(item.id);
    setForm({
      fullName: item.fullName || "",
      image: item.image || "",
      order: item.order || 0,
      uzPos: item.uz?.position || "",
      ruPos: item.ru?.position || "",
      enPos: item.en?.position || "",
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
        fullName: form.fullName,
        image: form.image || null,
        order: Number(form.order) || 0,
        uz: { position: form.uzPos },
        ...(form.ruPos ? { ru: { position: form.ruPos } } : {}),
        ...(form.enPos ? { en: { position: form.enPos } } : {}),
      };
      if (editId) await adminApi.updateTeam(editId, payload);
      else await adminApi.createTeam(payload);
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
        <h1 className="text-2xl font-bold text-slate-900">Jamoa a'zolari</h1>
        <button type="button" onClick={openCreate} className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 text-white text-sm font-semibold cursor-pointer">
          <Plus className="h-4 w-4" /> Qo'shish
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {items.map((item) => (
          <div key={item.id} className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs">
            <img src={item.image} alt="" className="h-44 w-full object-cover bg-slate-100" onError={(e) => (e.currentTarget.style.display = "none")} />
            <div className="p-4 flex items-center justify-between">
              <div>
                <h3 className="font-bold text-slate-900">{item.fullName}</h3>
                <p className="text-xs text-slate-500">{item.uz?.position}</p>
              </div>
              <div className="flex gap-1">
                <button type="button" onClick={() => openEdit(item)} className="p-2 rounded-lg text-slate-600 hover:bg-slate-100 cursor-pointer"><Pencil className="h-4 w-4" /></button>
                <button type="button" onClick={() => { if (confirm("O'chirilsinmi?")) adminApi.deleteTeam(item.id).then(load); }} className="p-2 rounded-lg text-red-600 hover:bg-red-50 cursor-pointer"><Trash2 className="h-4 w-4" /></button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <ModalDialog isOpen={modalOpen} onClose={() => setModalOpen(false)} title={editId ? "Tahrirlash" : "Yangi xodim"}>
        <form onSubmit={handleSubmit} className="space-y-4">
          {error && <div className="p-3 rounded-xl bg-red-50 text-red-700 text-sm">{error}</div>}
          <ImageUploader value={form.image} onChange={(url) => setForm({ ...form, image: url })} />
          <input type="text" required placeholder="To'liq ism *" value={form.fullName} onChange={(e) => setForm({ ...form, fullName: e.target.value })} className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm" />
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <input type="text" required placeholder="Lavozim (UZ) *" value={form.uzPos} onChange={(e) => setForm({ ...form, uzPos: e.target.value })} className="px-3 py-2 rounded-xl border border-slate-300 text-sm" />
            <input type="text" placeholder="Lavozim (RU)" value={form.ruPos} onChange={(e) => setForm({ ...form, ruPos: e.target.value })} className="px-3 py-2 rounded-xl border border-slate-300 text-sm" />
            <input type="text" placeholder="Lavozim (EN)" value={form.enPos} onChange={(e) => setForm({ ...form, enPos: e.target.value })} className="px-3 py-2 rounded-xl border border-slate-300 text-sm" />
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
