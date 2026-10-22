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
          className="absolute inset-0 bg-black/85 backdrop-blur-md cursor-pointer"
          onClick={onClose}
        />

        {/* Modal Window Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.92, y: 15 }}
          transition={{ type: "spring", damping: 25, stiffness: 300 }}
          className="relative z-10 flex flex-col max-w-5xl w-full max-h-[92vh] bg-[#221610]/95 border border-amber-400/40 rounded-2xl shadow-[0_25px_60px_rgba(0,0,0,0.85)] overflow-hidden"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Top Bar Header */}
          <div className="flex items-center justify-between px-5 py-3 border-b border-amber-400/20 bg-black/40">
            <div className="flex items-center gap-2.5">
              <span className="p-1.5 rounded-lg bg-amber-400/15 text-amber-300 border border-amber-400/30">
                <ZoomIn className="w-4 h-4" />
              </span>
              <div>
                <h4 className="font-sans font-bold text-sm text-[#fff1ea] line-clamp-1">
                  {title || alt || "Chi Tiết Biểu Đồ Phân Tích KDD"}
                </h4>
                <span className="font-mono text-[10px] text-[#d3c5ac]/70">
                  Độ phân giải cao · Bấm Esc hoặc click ngoài để đóng
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <a
                href={src}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-[#d3c5ac] hover:text-white transition-colors"
                title="Mở trong tab mới"
              >
                <ExternalLink className="w-4 h-4" />
              </a>
              <button
                onClick={onClose}
                className="p-2 rounded-lg bg-rose-500/20 hover:bg-rose-500/40 text-rose-300 hover:text-white border border-rose-500/30 transition-colors"
                title="Đóng (Esc)"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Central Image Showcase */}
          <div className="relative flex-1 min-h-[380px] max-h-[72vh] p-3 sm:p-5 flex items-center justify-center bg-white/95 overflow-hidden">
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
          <div className="px-5 py-2.5 border-t border-amber-400/20 bg-black/50 flex items-center justify-between text-xs font-mono">
            <span className="text-amber-300 truncate max-w-xl">
              📊 {alt || "Mô hình định lượng dữ liệu cà phê Tây Nguyên (2014 – 2026)"}
            </span>
            <span className="text-[#d3c5ac]/60 text-[10px] hidden sm:inline">
              DA-SGU KDD LAB · SUNLIT HARVEST
            </span>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default ImageModal;
