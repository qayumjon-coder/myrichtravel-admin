import { useEffect, useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import { adminApi } from "../api/adminApi";
import { ModalDialog } from "../components/ModalDialog";

const emptyForm = { videoUrl: "", uzTitle: "", ruTitle: "", enTitle: "" };

export function NewsPage() {
  const [items, setItems] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);

  const load = () => adminApi.getNews().then((res) => setItems(res.news || []));
  useEffect(() => { load(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await adminApi.createNews({
        videoUrl: form.videoUrl || null,
        uz: { title: form.uzTitle },
        ...(form.ruTitle ? { ru: { title: form.ruTitle } } : {}),
        ...(form.enTitle ? { en: { title: form.enTitle } } : {}),
      });
      setModalOpen(false);
      setForm(emptyForm);
      load();
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-slate-900">Yangiliklar (Video)</h1>
        <button type="button" onClick={() => setModalOpen(true)} className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 text-white text-sm font-semibold cursor-pointer">
          <Plus className="h-4 w-4" /> Qo'shish
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {items.map((item) => (
          <div key={item.id} className="bg-white rounded-2xl border border-slate-200 p-4 flex justify-between gap-3 shadow-xs">
            <div className="min-w-0">
              <h3 className="font-bold text-slate-900 truncate">{item.uz?.title}</h3>
              <p className="text-xs text-slate-500 truncate mt-1">{item.videoUrl}</p>
            </div>
            <button type="button" onClick={() => { if (confirm("O'chirilsinmi?")) adminApi.deleteNews(item.id).then(load); }} className="p-2 h-fit rounded-lg text-red-600 hover:bg-red-50 cursor-pointer">
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
        ))}
      </div>

      <ModalDialog isOpen={modalOpen} onClose={() => setModalOpen(false)} title="Yangi yangilik">
        <form onSubmit={handleSubmit} className="space-y-4">
          <input type="url" placeholder="Video havolasi (YouTube, Instagram Reel)" value={form.videoUrl} onChange={(e) => setForm({ ...form, videoUrl: e.target.value })} className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm" />
          <input type="text" required placeholder="Sarlavha (UZ) *" value={form.uzTitle} onChange={(e) => setForm({ ...form, uzTitle: e.target.value })} className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm" />
          <input type="text" placeholder="Sarlavha (RU)" value={form.ruTitle} onChange={(e) => setForm({ ...form, ruTitle: e.target.value })} className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm" />
          <input type="text" placeholder="Sarlavha (EN)" value={form.enTitle} onChange={(e) => setForm({ ...form, enTitle: e.target.value })} className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm" />
          <div className="flex justify-end gap-2">
            <button type="button" onClick={() => setModalOpen(false)} className="px-4 py-2 rounded-xl border border-slate-300 text-sm cursor-pointer">Bekor qilish</button>
            <button type="submit" disabled={saving} className="px-5 py-2 rounded-xl bg-slate-900 text-white text-sm font-semibold cursor-pointer">{saving ? "Saqlanmoqda..." : "Saqlash"}</button>
          </div>
        </form>
      </ModalDialog>
    </div>
  );
}
