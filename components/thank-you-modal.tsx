"use client";

import { useEffect } from "react";
import { CheckCircle2, X } from "lucide-react";

interface ThankYouModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  message?: string;
}

export default function ThankYouModal({
  isOpen,
  onClose,
  title = "Thank You!",
  message = "Your submission has been received successfully.",
}: ThankYouModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-4 backdrop-blur-[1px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="thank-you-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-md rounded-xl bg-white p-6 sm:p-8 text-center text-gray-900 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close popup"
          className="absolute right-3 top-3 rounded-full p-1.5 text-gray-400 hover:bg-gray-100 hover:text-gray-700 transition-colors"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-green-100">
          <CheckCircle2 className="h-8 w-8 text-green-600" />
        </div>

        <h3
          id="thank-you-modal-title"
          className="text-2xl font-bold text-[#00418d] mb-2"
        >
          {title}
        </h3>
        <p className="text-sm sm:text-base text-gray-600 mb-6">{message}</p>

        <button
          type="button"
          onClick={onClose}
          className="inline-flex items-center justify-center rounded-md bg-[#335f92] px-8 py-2.5 text-sm font-medium text-white hover:bg-[#00418d] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00418d] focus-visible:ring-offset-2"
        >
          Close
        </button>
      </div>
    </div>
  );
}
