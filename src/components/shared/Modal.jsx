import { X } from "lucide-react";

export default function Modal({ open, title, children, onClose, maxWidth = "max-w-lg" }) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <button
        type="button"
        aria-label="Close modal backdrop"
        className="absolute inset-0 bg-black/45"
        onClick={onClose}
      />
      <div className={"relative w-full " + maxWidth + " rounded-2xl bg-white shadow-2xl border border-gray-100"}>
        <div className="flex items-start justify-between gap-4 border-b border-gray-100 px-5 py-4">
          <h3 className="text-lg font-semibold text-primary">{title}</h3>
          <button
            type="button"
            onClick={onClose}
            className="rounded-md p-1 text-subText hover:bg-neutral hover:text-primary transition-colors"
            aria-label="Close modal"
          >
            <X size={18} />
          </button>
        </div>
        <div className="px-5 py-4">{children}</div>
      </div>
    </div>
  );
}
