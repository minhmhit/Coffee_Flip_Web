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
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#253538]/50 backdrop-blur-sm animate-fade-in select-none">
      <div className="relative w-full max-w-2xl max-h-[85vh] rounded-2xl bg-ivory-base border border-slate-border shadow-modal-elevated flex flex-col overflow-hidden text-teal-slate">
        {/* Modal Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#606B70]/15 bg-ivory-surface">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-sage-light text-deep-forest border border-sage-accent/30">
              <BookOpen className="w-5 h-5 text-deep-forest" />
            </div>
            <div>
              <h3 className="font-serif font-bold text-base text-deep-forest">
                Mục Lục Chuyên Khảo KDD
              </h3>
              <p className="font-sans text-xs text-primary-slate">
                11 Spreads Nghiên Cứu &amp; Mô Hình Thực Nghiệm Chuẩn DA-SGU
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full text-primary-slate hover:text-deep-forest hover:bg-[#606B70]/10 transition-colors"
            title="Đóng (Esc)"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Spreads List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-2.5">
          {SPREADS_CATALOG.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                onSelectSpread(item.targetPage);
                onClose();
              }}
              className="w-full text-left p-3.5 rounded-xl border border-[#606B70]/15 hover:border-sage-accent bg-white hover:bg-ivory-surface transition-all group flex items-start justify-between gap-4 shadow-card-subtle"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-sage-light text-deep-forest border border-sage-accent/30">
                    SPREAD {item.spreadNumber.toString().padStart(2, "0")}
                  </span>
                  <span className="text-[10px] font-sans uppercase tracking-wider text-primary-slate font-semibold">
                    {item.tag}
                  </span>
                </div>
                <h4 className="font-serif font-bold text-sm text-deep-forest group-hover:text-teal-slate transition-colors">
                  {item.title}
                </h4>
                <p className="text-xs text-primary-slate line-clamp-1">
                  {item.subtitle}
                </p>
              </div>
              <div className="text-right shrink-0">
                <span className="font-mono text-xs text-teal-slate group-hover:text-deep-forest flex items-center gap-1 font-semibold">
                  Trang {item.pages}
                  <ExternalLink className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity text-primary-slate" />
                </span>
              </div>
            </button>
          ))}
        </div>

        {/* Modal Footer */}
        <div className="px-6 py-3 border-t border-[#606B70]/15 bg-ivory-surface flex items-center justify-between text-[11px] font-sans text-primary-slate">
          <span>{PROJECT_INFO.faculty} · 2026</span>
          <span>Dùng phím mũi tên ◀ ▶ để lật sách</span>
        </div>
      </div>
    </div>
  );
};

export default TocModal;
