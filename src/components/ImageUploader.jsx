import { useState } from "react";
import { Upload, X, Loader2 } from "lucide-react";
import { adminApi } from "../api/adminApi";

export function ImageUploader({ value, onChange, multiple = false, label = "Rasm yuklash" }) {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");

  const list = multiple ? (Array.isArray(value) ? value : []) : value ? [value] : [];

  const handleFiles = async (e) => {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;

    setError("");
    setUploading(true);
    try {
      const res = await adminApi.uploadImages(files);
      const urls = res.images || [];
      if (multiple) {
        onChange([...list, ...urls]);
      } else {
        onChange(urls[0] || "");
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  };

  const removeImage = (idx) => {
    if (multiple) {
      onChange(list.filter((_, i) => i !== idx));
    } else {
      onChange("");
    }
  };

  return (
    <div className="space-y-2">
      <label className="block text-xs font-semibold text-slate-700">{label}</label>
      <div className="flex flex-wrap gap-3 items-center">
        {list.map((url, idx) => (
          <div
            key={idx}
            className="relative h-20 w-24 rounded-xl overflow-hidden border border-slate-200 bg-slate-100 group"
          >
            <img src={url} alt="" className="w-full h-full object-cover" />
            <button
              type="button"
              onClick={() => removeImage(idx)}
              className="absolute top-1 right-1 p-1 rounded-full bg-slate-900/80 text-white hover:bg-red-600 cursor-pointer"
              aria-label="O'chirish"
            >
              <X className="h-3 w-3" />
            </button>
          </div>
        ))}

        <label className="h-20 px-4 rounded-xl border-2 border-dashed border-slate-300 hover:border-amber-500 flex flex-col items-center justify-center text-xs text-slate-600 cursor-pointer bg-slate-50 hover:bg-amber-50/30 transition-colors">
          {uploading ? (
            <Loader2 className="h-5 w-5 animate-spin text-amber-600" />
          ) : (
            <>
              <Upload className="h-4 w-4 mb-1 text-slate-500" />
              <span>{multiple ? "Rasmlar tanlash" : "Rasm tanlash"}</span>
            </>
          )}
          <input
            type="file"
            accept="image/*,.heic,.heif"
            multiple={multiple}
            onChange={handleFiles}
            className="hidden"
            disabled={uploading}
          />
        </label>
      </div>
      {error && <p className="text-xs text-red-600">{error}</p>}
    </div>
  );
}
