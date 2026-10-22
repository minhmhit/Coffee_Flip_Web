"use client";

import React from "react";
import { BookOpen, X, ExternalLink } from "lucide-react";
import { SPREADS_CATALOG, PROJECT_INFO } from "@/constants/spreadsData";

interface TocModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectSpread: (targetPage: number) => void;
}

export const TocModal: React.FC<TocModalProps> = ({
  isOpen,
  onClose,
  onSelectSpread,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md animate-fade-in select-none">
      <div className="relative w-full max-w-2xl max-h-[85vh] rounded-2xl bg-[#261912]/95 border border-amber-400/30 shadow-[0_25px_60px_rgba(0,0,0,0.7)] flex flex-col overflow-hidden text-[#f3ded4]">
        {/* Modal Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 bg-[#1c120c]/80">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-amber-400/15 text-amber-300 border border-amber-400/30">
              <BookOpen className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-sans font-bold text-base text-[#f3ded4]">
                Mục Lục Chuyên Khảo KDD
              </h3>
              <p className="font-mono text-xs text-[#d3c5ac]">
                11 Spreads Nghiên Cứu &amp; Mô Hình Thực Nghiệm
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full text-[#d3c5ac] hover:text-[#f3ded4] hover:bg-white/10 transition-colors"
            title="Đóng (Esc)"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Spreads List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-2">
          {SPREADS_CATALOG.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                onSelectSpread(item.targetPage);
                onClose();
              }}
              className="w-full text-left p-3.5 rounded-xl border border-white/5 hover:border-amber-400/50 bg-[#1f140e]/60 hover:bg-[#332219]/80 transition-all group flex items-start justify-between gap-4"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-amber-400/15 text-amber-300 border border-amber-400/30">
                    SPREAD {item.spreadNumber.toString().padStart(2, "0")}
                  </span>
                  <span className="text-[10px] font-mono text-[#4cd7f6] tracking-wider font-semibold">
                    {item.tag}
                  </span>
                </div>
                <h4 className="font-sans font-bold text-sm text-[#f3ded4] group-hover:text-amber-200 transition-colors">
                  {item.title}
                </h4>
                <p className="text-xs text-[#d3c5ac] line-clamp-1">
                  {item.subtitle}
                </p>
              </div>
              <div className="text-right shrink-0">
                <span className="font-mono text-xs text-[#d3c5ac] group-hover:text-amber-300 flex items-center gap-1 font-semibold">
                  Trang {item.pages}
                  <ExternalLink className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                </span>
              </div>
            </button>
          ))}
        </div>

        {/* Modal Footer */}
        <div className="px-6 py-3 border-t border-white/10 bg-[#1c120c]/90 flex items-center justify-between text-[11px] font-mono text-[#d3c5ac]">
          <span>{PROJECT_INFO.faculty} · 2026</span>
          <span>Dùng phím mũi tên ◀ ▶ để lật sách</span>
        </div>
      </div>
    </div>
  );
};

export default TocModal;
