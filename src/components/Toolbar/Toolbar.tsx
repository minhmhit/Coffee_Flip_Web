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

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") onPrevPage();
      if (e.key === "ArrowRight") onNextPage();
      if (e.key === "Home") onFirstPage();
      if (e.key === "End") onLastPage();
      if (e.key === "Escape") setIsTocOpen(false);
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
      {/* Docked Floating Navigation Bar */}
      <nav
        aria-label="Điều khiển sách lật"
        className="fixed bottom-5 left-1/2 -translate-x-1/2 z-40 flex items-center gap-1.5 sm:gap-2.5 px-4 py-2 rounded-full bg-[#241913]/92 text-[#f3ded4] backdrop-blur-2xl border border-amber-400/30 shadow-[0_12px_32px_rgba(24,14,8,0.38)] select-none"
      >
        {/* TOC Button */}
        <button
          onClick={() => setIsTocOpen(true)}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-mono font-medium text-[#f3ded4] hover:text-amber-300 hover:bg-white/10 transition-colors"
          title="Mở danh mục Spreads (TOC)"
        >
          <ListOrdered className="w-4 h-4 text-amber-400" />
          <span className="hidden sm:inline">Mục Lục</span>
        </button>

        <div className="w-px h-4 bg-white/15" />

        {/* Previous / First Controls */}
        <button
          onClick={onFirstPage}
          disabled={currentPage <= 0}
          className="p-1.5 rounded-full text-[#d3c5ac] hover:text-amber-300 hover:bg-white/10 disabled:opacity-30 disabled:pointer-events-none transition-colors"
          title="Trang đầu (Home)"
        >
          <ChevronsLeft className="w-4 h-4" />
        </button>

        <button
          onClick={onPrevPage}
          disabled={currentPage <= 0}
          className="p-1.5 rounded-full text-[#d3c5ac] hover:text-amber-300 hover:bg-white/10 disabled:opacity-30 disabled:pointer-events-none transition-colors"
          title="Trang trước (◀)"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>

        {/* Page Counter Pill */}
        <div className="px-3 py-1 rounded-lg bg-black/40 border border-white/10 font-mono text-xs flex items-center gap-1">
          <span className="text-amber-300 font-bold">
            {currentPage + 1}
          </span>
          <span className="text-white/40">/</span>
          <span>{totalPages > 0 ? totalPages : 4}</span>
        </div>

        {/* Next / Last Controls */}
        <button
          onClick={onNextPage}
          disabled={currentPage >= totalPages - 1}
          className="p-1.5 rounded-full text-[#d3c5ac] hover:text-amber-300 hover:bg-white/10 disabled:opacity-30 disabled:pointer-events-none transition-colors"
          title="Trang sau (▶)"
        >
          <ChevronRight className="w-4 h-4" />
        </button>

        <button
          onClick={onLastPage}
          disabled={currentPage >= totalPages - 1}
          className="p-1.5 rounded-full text-[#d3c5ac] hover:text-amber-300 hover:bg-white/10 disabled:opacity-30 disabled:pointer-events-none transition-colors"
          title="Trang cuối (End)"
        >
          <ChevronsRight className="w-4 h-4" />
        </button>

        <div className="w-px h-4 bg-white/15" />

        {/* Sound FX Toggle */}
        <button
          onClick={handleSoundToggle}
          className={`p-2 rounded-full transition-colors ${
            soundOn
              ? "text-amber-400 hover:bg-amber-400/15"
              : "text-[#d3c5ac]/40 hover:bg-white/5"
          }`}
          title={soundOn ? "Tắt âm thanh lật trang (M)" : "Bật âm thanh lật trang (M)"}
        >
          {soundOn ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
        </button>

        {/* Fullscreen Toggle */}
        <button
          onClick={toggleFullscreen}
          className="p-2 rounded-full text-[#d3c5ac] hover:text-amber-300 hover:bg-white/10 transition-colors"
          title={isFullscreen ? "Thoát toàn màn hình" : "Toàn màn hình"}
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
