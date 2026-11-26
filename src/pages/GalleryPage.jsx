import { useEffect, useState } from "react";
import { Trash2 } from "lucide-react";
import { adminApi } from "../api/adminApi";
import { ImageUploader } from "../components/ImageUploader";

export function GalleryPage() {
  const [items, setItems] = useState([]);
  const [pendingUrls, setPendingUrls] = useState([]);

  const load = () => adminApi.getGallery().then((res) => setItems(res.gallery || []));
  useEffect(() => { load(); }, []);

  const handleSave = async () => {
    if (!pendingUrls.length) return;
    await adminApi.createGallery({ images: pendingUrls });
    setPendingUrls([]);
    load();
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-slate-900">Fotogalereya</h1>

      <div className="bg-white rounded-2xl border border-slate-200 p-5 space-y-4 shadow-xs">
        <ImageUploader multiple value={pendingUrls} onChange={setPendingUrls} label="Yangi rasmlar yuklash" />
        {pendingUrls.length > 0 && (
          <button type="button" onClick={handleSave} className="px-5 py-2.5 rounded-xl bg-slate-900 text-white text-sm font-semibold cursor-pointer">
            Galereyaga saqlash ({pendingUrls.length} ta)
          </button>
        )}
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-4">
        {items.map((item) => (
          <div key={item.id} className="relative h-36 rounded-xl overflow-hidden border border-slate-200 bg-slate-100 group">
            <img src={item.image} alt="" className="w-full h-full object-cover" />
            <button
              type="button"
              onClick={() => { if (confirm("O'chirilsinmi?")) adminApi.deleteGallery(item.id).then(load); }}
              className="absolute top-2 right-2 p-1.5 rounded-full bg-slate-900/80 text-white hover:bg-red-600 cursor-pointer"
            >
              <Trash2 className="h-3.5 w-3.5" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
