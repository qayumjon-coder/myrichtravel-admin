import { useEffect, useRef } from "react";
import { X } from "lucide-react";

export function ModalDialog({ isOpen, onClose, title, children }) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (isOpen && !dialog.open) dialog.showModal();
    else if (!isOpen && dialog.open) dialog.close();
  }, [isOpen]);

  return (
    <dialog
      ref={dialogRef}
      closedby="any"
      onClose={onClose}
      aria-labelledby="admin-modal-title"
      className="m-auto w-full max-w-2xl rounded-2xl bg-white p-0 shadow-2xl border border-slate-200 text-slate-900"
    >
      <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 sticky top-0 bg-white z-10">
        <h1 id="admin-modal-title" className="text-lg font-bold text-slate-900">
          {title}
        </h1>
        <button
          type="button"
          onClick={onClose}
          aria-label="Yopish"
          className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 cursor-pointer"
        >
          <X className="h-5 w-5" />
        </button>
      </div>
      <div className="p-6 max-h-[80dvh] overflow-y-auto">{children}</div>
    </dialog>
  );
}
