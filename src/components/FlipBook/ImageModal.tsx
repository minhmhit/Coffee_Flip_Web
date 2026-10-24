"use client";

import React, { useEffect, useCallback } from "react";
import Image from "next/image";
import { X, ZoomIn, Download, ExternalLink } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export interface ImageModalProps {
  isOpen: boolean;
  src: string | null;
  alt: string | null;
  title?: string;
  onClose: () => void;
}

export const ImageModal: React.FC<ImageModalProps> = ({
  isOpen,
  src,
  alt,
  title,
  onClose,
}) => {
  // Close on Escape key
  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    },
    [onClose]
  );

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, handleKeyDown]);

  if (!isOpen || !src) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-8">
        {/* Backdrop overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="absolute inset-0 bg-[#253538]/60 backdrop-blur-md cursor-pointer"
          onClick={onClose}
        />

        {/* Modal Window Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.92, y: 15 }}
          transition={{ type: "spring", damping: 25, stiffness: 300 }}
          className="relative z-10 flex flex-col max-w-5xl w-full max-h-[92vh] bg-ivory-base border border-slate-border rounded-2xl shadow-modal-elevated overflow-hidden text-teal-slate"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Top Bar Header */}
          <div className="flex items-center justify-between px-5 py-3 border-b border-[#606B70]/15 bg-ivory-surface">
            <div className="flex items-center gap-2.5">
              <span className="p-1.5 rounded-lg bg-sage-light text-deep-forest border border-sage-accent/30">
                <ZoomIn className="w-4 h-4" />
              </span>
              <div>
                <h4 className="font-serif font-bold text-sm text-deep-forest line-clamp-1">
                  {title || alt || "Chi Tiết Biểu Đồ Phân Tích KDD"}
                </h4>
                <span className="font-sans text-[10px] text-primary-slate">
                  Độ phân giải cao · Bấm Esc hoặc click ngoài để đóng
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <a
                href={src}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg bg-[#606B70]/10 hover:bg-[#606B70]/20 text-primary-slate hover:text-deep-forest transition-colors"
                title="Mở trong tab mới"
              >
                <ExternalLink className="w-4 h-4" />
              </a>
              <button
                onClick={onClose}
                className="p-2 rounded-lg bg-alert-rose/10 hover:bg-alert-rose/25 text-alert-rose border border-alert-rose/30 transition-colors"
                title="Đóng (Esc)"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Central Image Showcase */}
          <div className="relative flex-1 min-h-[380px] max-h-[72vh] p-3 sm:p-5 flex items-center justify-center bg-white overflow-hidden">
            <div className="relative w-full h-full min-h-[360px] flex items-center justify-center">
              <Image
                src={src}
                alt={alt || "Biểu đồ phân tích phóng to"}
                fill
                className="object-contain"
                sizes="(max-width: 1280px) 90vw, 1100px"
                priority
              />
            </div>
          </div>

          {/* Bottom Caption Bar */}
          <div className="px-5 py-2.5 border-t border-[#606B70]/15 bg-ivory-surface flex items-center justify-between text-xs font-mono">
            <span className="text-teal-slate truncate max-w-xl font-sans text-xs">
              📊 {alt || "Mô hình định lượng dữ liệu cà phê Tây Nguyên (2014 – 2026)"}
            </span>
            <span className="text-primary-slate text-[10px] font-sans hidden sm:inline uppercase tracking-wider">
              DA-SGU KDD LAB · IVORY SLATE ACADEMIC
            </span>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default ImageModal;
