import { useEffect, useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import { adminApi } from "../api/adminApi";
import { ModalDialog } from "../components/ModalDialog";
import { ImageUploader } from "../components/ImageUploader";

const emptyForm = { image: "", rating: 5, uzAuthor: "", uzContent: "", ruAuthor: "", ruContent: "", enAuthor: "", enContent: "" };

export function TestimonialsPage() {
  const [items, setItems] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);

  const load = () => adminApi.getTestimonials().then((res) => setItems(res.testimonials || []));
  useEffect(() => { load(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await adminApi.createTestimonial({
        image: form.image || null,
        rating: Number(form.rating) || 5,
        uz: { author: form.uzAuthor, content: form.uzContent },
        ...(form.ruAuthor && form.ruContent ? { ru: { author: form.ruAuthor, content: form.ruContent } } : {}),
        ...(form.enAuthor && form.enContent ? { en: { author: form.enAuthor, content: form.enContent } } : {}),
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
        <h1 className="text-2xl font-bold text-slate-900">Mijoz sharhlari</h1>
        <button type="button" onClick={() => setModalOpen(true)} className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 text-white text-sm font-semibold cursor-pointer">
          <Plus className="h-4 w-4" /> Qo'shish
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {items.map((item) => (
          <div key={item.id} className="bg-white rounded-2xl border border-slate-200 p-5 flex justify-between gap-4 shadow-xs">
            <div>
              <div className="font-bold text-slate-900">{item.uz?.author} ({item.rating}★)</div>
              <p className="text-sm text-slate-600 mt-1">{item.uz?.content}</p>
            </div>
            <button type="button" onClick={() => { if (confirm("O'chirilsinmi?")) adminApi.deleteTestimonial(item.id).then(load); }} className="p-2 h-fit rounded-lg text-red-600 hover:bg-red-50 cursor-pointer">
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
        ))}
      </div>

      <ModalDialog isOpen={modalOpen} onClose={() => setModalOpen(false)} title="Yangi sharh">
        <form onSubmit={handleSubmit} className="space-y-4">
          <ImageUploader value={form.image} onChange={(url) => setForm({ ...form, image: url })} label="Mijoz rasmi" />
          <input type="number" min={1} max={5} placeholder="Reyting (1-5)" value={form.rating} onChange={(e) => setForm({ ...form, rating: e.target.value })} className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm" />
          <input type="text" required placeholder="Muallif (UZ) *" value={form.uzAuthor} onChange={(e) => setForm({ ...form, uzAuthor: e.target.value })} className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm" />
          <textarea required rows={3} placeholder="Sharh matni (UZ) *" value={form.uzContent} onChange={(e) => setForm({ ...form, uzContent: e.target.value })} className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm" />
          <div className="flex justify-end gap-2">
            <button type="button" onClick={() => setModalOpen(false)} className="px-4 py-2 rounded-xl border border-slate-300 text-sm cursor-pointer">Bekor qilish</button>
            <button type="submit" disabled={saving} className="px-5 py-2 rounded-xl bg-slate-900 text-white text-sm font-semibold cursor-pointer">{saving ? "Saqlanmoqda..." : "Saqlash"}</button>
          </div>
        </form>
      </ModalDialog>
    </div>
  );
}
