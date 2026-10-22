"use client";

import React, { useState, useEffect } from "react";
import {
  ChevronsLeft,
  ChevronLeft,
  ChevronRight,
  ChevronsRight,
  Maximize,
  Minimize,
  Volume2,
  VolumeX,
  BookOpen,
  ListOrdered,
  X,
  ExternalLink,
} from "lucide-react";
import { toggleSound, getSoundEnabled } from "@/lib/audio";

export interface SpreadItem {
  id: number;
  spreadNumber: number;
  pages: string;
  targetPage: number;
  title: string;
  subtitle: string;
  tag: string;
}

export const SPREADS_METADATA: SpreadItem[] = [
  {
    id: 1,
    spreadNumber: 1,
    pages: "01 - 02",
    targetPage: 0,
    title: "THE COVER & THE PAIN",
    subtitle: "Khởi đầu ngã rẽ Buôn Hồ & Cơn địa chấn 170.000 đ/kg",
    tag: "STORY & CONTEXT",
  },
  {
    id: 2,
    spreadNumber: 2,
    pages: "03 - 04",
    targetPage: 2,
    title: "THE ARCHITECTURE",
    subtitle: "KDD Pipeline 7 Bước Chuẩn DA-SGU & Giải Phẫu 153 Tháng",
    tag: "FRAMEWORK",
  },
  {
    id: 3,
    spreadNumber: 3,
    pages: "05 - 06",
    targetPage: 4,
    title: "CLEANING & DISCOVERY",
    subtitle: "The 3-Sigma Dilemma (Z = 2.91) & Ma Trận Tương Quan Pearson",
    tag: "PREPROCESSING",
  },
  {
    id: 4,
    spreadNumber: 4,
    pages: "07 - 08",
    targetPage: 6,
    title: "THE ENGINE: OLS",
    subtitle: "Backward Elimination & Phương Trình Hồi Quy Vàng (R² = 92.53%)",
    tag: "CORE MODEL",
  },
  {
    id: 5,
    spreadNumber: 5,
    pages: "09 - 10",
    targetPage: 8,
    tag: "DIAGNOSTICS",
    title: "DIAGNOSTICS & THE CURE",
    subtitle: "4 Giả Định Kinh Tế Lượng & Khiên Bảo Vệ Chuẩn Vững HC3",
  },
  {
    id: 6,
    spreadNumber: 6,
    pages: "11 - 12",
    targetPage: 10,
    title: "THE BENCHMARK BATTLE",
    subtitle: "Đa Thức Phi Tuyến Dầu Thô & Bẫy Ngoại Suy (Extrapolation Failure)",
    tag: "BENCHMARK",
  },
  {
    id: 7,
    spreadNumber: 7,
    pages: "13 - 14",
    targetPage: 12,
    title: "THE FORECAST",
    subtitle: "31 Tháng Kiểm Thử Ngoài Mẫu (MAPE 6.39%) & 3 Kịch Bản Tương Lai",
    tag: "PREDICTION",
  },
  {
    id: 8,
    spreadNumber: 8,
    pages: "15 - 16",
    targetPage: 14,
    title: "DISCOVER THE UNSEEN",
    subtitle: "Gom Cụm K-Means (K = 3) & Hồ Sơ 3 Trạng Thái Siêu Chu Kỳ",
    tag: "DATA MINING",
  },
  {
    id: 9,
    spreadNumber: 9,
    pages: "17 - 18",
    targetPage: 16,
    title: "RULES OF THE GAME",
    subtitle: "Cây Quyết Định CART (97.39%) & 5 Luật Kinh Doanh Cà Phê",
    tag: "DECISION TREE",
  },
  {
    id: 10,
    spreadNumber: 10,
    pages: "19 - 20",
    targetPage: 18,
    title: "THE ENDGAME",
    subtitle: "Khuyến Nghị Sinh Kế Nông Dân, Doanh Nghiệp & Hướng Phát Triển AI",
    tag: "RECOMMENDATION",
  },
  {
    id: 11,
    spreadNumber: 11,
    pages: "21 - 22",
    targetPage: 20,
    title: "THE BACK COVER",
    subtitle: "Lời Tri Ân Bộ Môn CNTT - SGU & Thông Tin Đồ Án",
    tag: "EPILOGUE",
  },
];

interface ToolbarProps {
  currentPage: number;
  totalPages: number;
  onFirstPage: () => void;
  onPrevPage: () => void;
  onNextPage: () => void;
  onLastPage: () => void;
  onJumpToPage: (pageIndex: number) => void;
}

export const Toolbar: React.FC<ToolbarProps> = ({
  currentPage,
  totalPages,
  onFirstPage,
  onPrevPage,
  onNextPage,
  onLastPage,
  onJumpToPage,
}) => {
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [soundOn, setSoundOn] = useState(true);
  const [isTocOpen, setIsTocOpen] = useState(false);

  useEffect(() => {
    setSoundOn(getSoundEnabled());

    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };

    document.addEventListener("fullscreenchange", handleFullscreenChange);

    // Keyboard Shortcuts
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") onPrevPage();
      if (e.key === "ArrowRight") onNextPage();
      if (e.key === "Home") onFirstPage();
      if (e.key === "End") onLastPage();
      if (e.key === "m" || e.key === "M") {
        const next = toggleSound();
        setSoundOn(next);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("fullscreenchange", handleFullscreenChange);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [onFirstPage, onLastPage, onNextPage, onPrevPage]);

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch((err) => {
        console.warn("Fullscreen request failed:", err);
      });
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen();
      }
    }
  };

  const handleSoundToggle = () => {
    const next = toggleSound();
    setSoundOn(next);
  };

  return (
    <>
      {/* Docked Floating Toolbar */}
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 flex items-center gap-1.5 md:gap-3 px-4 py-2 rounded-full glass-dock border border-espresso-border shadow-book-dual">
        {/* TOC Button */}
        <button
          onClick={() => setIsTocOpen(true)}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-mono font-medium text-cream-text hover:text-gold-primary hover:bg-white/5 transition-all"
          title="Mở danh mục Spreads (TOC)"
        >
          <ListOrdered className="w-4 h-4 text-gold-primary" />
          <span className="hidden sm:inline">Mục Lục</span>
        </button>

        <div className="w-[1px] h-4 bg-white/10" />

        {/* Navigation Controls */}
        <div className="flex items-center gap-1">
          <button
            onClick={onFirstPage}
            disabled={currentPage <= 0}
            className="p-1.5 rounded-full text-cream-muted hover:text-gold-primary hover:bg-white/5 disabled:opacity-30 disabled:pointer-events-none transition-all"
            title="Trang đầu (Home)"
          >
            <ChevronsLeft className="w-4 h-4" />
          </button>
          <button
            onClick={onPrevPage}
            disabled={currentPage <= 0}
            className="p-1.5 rounded-full text-cream-muted hover:text-gold-primary hover:bg-white/5 disabled:opacity-30 disabled:pointer-events-none transition-all"
            title="Trang trước (Mũi tên trái)"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          {/* Page Indicator */}
          <div className="px-3 py-1 rounded-md bg-espresso-dark/60 border border-white/5 font-mono text-xs text-cream-text flex items-center gap-1">
            <span className="text-gold-primary font-bold">
              {currentPage + 1}
            </span>
            <span className="text-cream-muted/50">/</span>
            <span>{totalPages > 0 ? totalPages : 22}</span>
          </div>

          <button
            onClick={onNextPage}
            disabled={currentPage >= totalPages - 1}
            className="p-1.5 rounded-full text-cream-muted hover:text-gold-primary hover:bg-white/5 disabled:opacity-30 disabled:pointer-events-none transition-all"
            title="Trang sau (Mũi tên phải)"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
          <button
            onClick={onLastPage}
            disabled={currentPage >= totalPages - 1}
            className="p-1.5 rounded-full text-cream-muted hover:text-gold-primary hover:bg-white/5 disabled:opacity-30 disabled:pointer-events-none transition-all"
            title="Trang cuối (End)"
          >
            <ChevronsRight className="w-4 h-4" />
          </button>
        </div>

        <div className="w-[1px] h-4 bg-white/10" />

        {/* Sound FX Toggle */}
        <button
          onClick={handleSoundToggle}
          className={`p-2 rounded-full transition-all ${
            soundOn
              ? "text-gold-primary hover:bg-gold-primary/10"
              : "text-cream-muted/40 hover:bg-white/5"
          }`}
          title={soundOn ? "Tắt âm thanh lật trang (M)" : "Bật âm thanh lật trang (M)"}
        >
          {soundOn ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
        </button>

        {/* Fullscreen Toggle */}
        <button
          onClick={toggleFullscreen}
          className="p-2 rounded-full text-cream-muted hover:text-gold-primary hover:bg-white/5 transition-all"
          title={isFullscreen ? "Thoát toàn màn hình" : "Chế độ toàn màn hình"}
        >
          {isFullscreen ? (
            <Minimize className="w-4 h-4" />
          ) : (
            <Maximize className="w-4 h-4" />
          )}
        </button>
      </div>

      {/* Table of Contents (TOC) Modal / Drawer */}
      {isTocOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md animate-fade-in">
          <div className="relative w-full max-w-2xl max-h-[85vh] rounded-2xl glass-panel border border-gold-primary/25 shadow-2xl flex flex-col overflow-hidden">
            {/* Modal Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 bg-espresso-container/70">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-gold-primary/10 text-gold-primary border border-gold-primary/20">
                  <BookOpen className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-sans font-bold text-base text-cream-text">
                    Mục Lục Chuyên Khảo KDD
                  </h3>
                  <p className="font-mono text-xs text-cream-muted">
                    11 Spreads Nghiên Cứu & Mô Hình Thực Nghiệm
                  </p>
                </div>
              </div>
              <button
                onClick={() => setIsTocOpen(false)}
                className="p-2 rounded-full text-cream-muted hover:text-cream-text hover:bg-white/10 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Spreads List */}
            <div className="flex-1 overflow-y-auto p-4 space-y-2">
              {SPREADS_METADATA.map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    onJumpToPage(item.targetPage);
                    setIsTocOpen(false);
                  }}
                  className="w-full text-left p-3.5 rounded-xl border border-white/5 hover:border-gold-primary/40 bg-espresso-surface/60 hover:bg-espresso-container-high/80 transition-all group flex items-start justify-between gap-4"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-gold-primary/15 text-gold-primary border border-gold-primary/30">
                        SPREAD {item.spreadNumber.toString().padStart(2, "0")}
                      </span>
                      <span className="text-[10px] font-mono text-cyan-neon tracking-wider">
                        {item.tag}
                      </span>
                    </div>
                    <h4 className="font-sans font-bold text-sm text-cream-text group-hover:text-gold-light transition-colors">
                      {item.title}
                    </h4>
                    <p className="text-xs text-cream-muted line-clamp-1">
                      {item.subtitle}
                    </p>
                  </div>
                  <div className="text-right shrink-0">
                    <span className="font-mono text-xs text-cream-muted/70 group-hover:text-gold-primary flex items-center gap-1 font-semibold">
                      Trang {item.pages}
                      <ExternalLink className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </span>
                  </div>
                </button>
              ))}
            </div>

            {/* Modal Footer */}
            <div className="px-6 py-3 border-t border-white/10 bg-espresso-dark/80 flex items-center justify-between text-[11px] font-mono text-cream-muted">
              <span>Đại học Sài Gòn (SGU) · 2026</span>
              <span>Dùng phím mũi tên ◀ ▶ để lật sách</span>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Toolbar;
