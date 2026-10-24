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
  ListOrdered,
} from "lucide-react";
import { toggleSound, getSoundEnabled } from "@/lib/audio";
import { TocModal } from "./TocModal";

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

    return () => {
      document.removeEventListener("fullscreenchange", handleFullscreenChange);
    };
  }, []);

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch((err) => {
        console.warn("Fullscreen error:", err);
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
      {/* Docked Floating Navigation Pill Bar - Ivory Slate Academic */}
      <nav
        aria-label="Điều khiển sách lật"
        className="fixed bottom-5 left-1/2 -translate-x-1/2 z-40 flex items-center gap-1.5 sm:gap-2 px-3.5 py-1.5 rounded-full bg-white/90 text-teal-slate backdrop-blur-xl border border-slate-border shadow-[0_8px_28px_rgba(37,53,56,0.12)] select-none"
      >
        {/* TOC Button */}
        <button
          onClick={() => setIsTocOpen(true)}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-sans font-medium text-teal-slate hover:text-deep-forest hover:bg-slate-light transition-colors"
          title="Mở danh mục Spreads (TOC)"
        >
          <ListOrdered className="w-4 h-4 text-primary-slate" />
          <span className="hidden sm:inline">Mục Lục</span>
        </button>

        <div className="w-px h-4 bg-[#606B70]/20" />

        {/* Previous / First Controls */}
        <button
          onClick={onFirstPage}
          disabled={currentPage <= 0}
          className="p-1.5 rounded-full text-primary-slate hover:text-deep-forest hover:bg-slate-light disabled:opacity-30 disabled:pointer-events-none transition-colors"
          title="Trang đầu (Home)"
        >
          <ChevronsLeft className="w-4 h-4" />
        </button>

        <button
          onClick={onPrevPage}
          disabled={currentPage <= 0}
          className="p-1.5 rounded-full text-primary-slate hover:text-deep-forest hover:bg-slate-light disabled:opacity-30 disabled:pointer-events-none transition-colors"
          title="Trang trước (◀)"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>

        {/* Dark Slate Page Counter Pill */}
        <div className="px-3.5 py-1 rounded-full bg-teal-slate text-white font-mono text-xs font-semibold flex items-center gap-1 shadow-xs tracking-wider">
          <span>{currentPage + 1}</span>
          <span className="text-white/60">/</span>
          <span>{totalPages > 0 ? totalPages : 24}</span>
        </div>

        {/* Next / Last Controls */}
        <button
          onClick={onNextPage}
          disabled={currentPage >= totalPages - 1}
          className="p-1.5 rounded-full text-primary-slate hover:text-deep-forest hover:bg-slate-light disabled:opacity-30 disabled:pointer-events-none transition-colors"
          title="Trang sau (▶)"
        >
          <ChevronRight className="w-4 h-4" />
        </button>

        <button
          onClick={onLastPage}
          disabled={currentPage >= totalPages - 1}
          className="p-1.5 rounded-full text-primary-slate hover:text-deep-forest hover:bg-slate-light disabled:opacity-30 disabled:pointer-events-none transition-colors"
          title="Trang cuối (End)"
        >
          <ChevronsRight className="w-4 h-4" />
        </button>

        <div className="w-px h-4 bg-[#606B70]/20" />

        {/* Sound FX Toggle */}
        <button
          onClick={handleSoundToggle}
          className={`p-2 rounded-full transition-colors ${
            soundOn
              ? "text-teal-slate hover:bg-slate-light"
              : "text-primary-slate/40 hover:bg-slate-light"
          }`}
          title={soundOn ? "Tắt âm thanh lật trang (M)" : "Bật âm thanh lật trang (M)"}
        >
          {soundOn ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
        </button>

        {/* Fullscreen Toggle */}
        <button
          onClick={toggleFullscreen}
          className="p-2 rounded-full text-primary-slate hover:text-deep-forest hover:bg-slate-light transition-colors"
          title={isFullscreen ? "Thoát toàn màn hình (F)" : "Toàn màn hình (F)"}
        >
          {isFullscreen ? <Minimize className="w-4 h-4" /> : <Maximize className="w-4 h-4" />}
        </button>
      </nav>

      {/* Table of Contents Modal */}
      <TocModal
        isOpen={isTocOpen}
        onClose={() => setIsTocOpen(false)}
        onSelectSpread={onJumpToPage}
      />
    </>
  );
};

export default Toolbar;
