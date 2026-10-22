"use client";

import React, { useRef, useState, useEffect, useCallback } from "react";
import dynamic from "next/dynamic";
import { BookEngineRef } from "./BookEngine";
import { Toolbar } from "@/components/Toolbar/Toolbar";
import { PROJECT_INFO } from "@/constants/spreadsData";
import { ImageModal } from "./ImageModal";
import { useKeyboardNavigation } from "@/hooks/useKeyboardNavigation";
import { triggerCelebrationConfetti } from "@/lib/confetti";
import { toggleSound } from "@/lib/audio";

// Dynamic import of BookEngine with ssr: false
const DynamicBookEngine = dynamic(() => import("./BookEngine"), {
  ssr: false,
  loading: () => (
    <div className="flex flex-col items-center justify-center w-[540px] md:w-[1080px] h-[720px] bg-[#261912]/80 rounded-2xl border border-amber-400/20 text-amber-300 gap-4 shadow-2xl">
      <div className="w-10 h-10 border-4 border-amber-400 border-t-transparent rounded-full animate-spin" />
      <span className="font-mono text-xs tracking-wider uppercase font-semibold">
        Đang khởi tạo Espresso Lumina Book Engine...
      </span>
    </div>
  ),
});

interface FlipBookStageProps {
  children: React.ReactNode;
  totalPages?: number;
}

export const FlipBookStage: React.FC<FlipBookStageProps> = ({
  children,
  totalPages = 24,
}) => {
  const bookRef = useRef<BookEngineRef | null>(null);
  const [currentPage, setCurrentPage] = useState<number>(0);
  const [scale, setScale] = useState<number>(1);
  const [isMobile, setIsMobile] = useState<boolean>(false);
  const [mounted, setMounted] = useState<boolean>(false);
  const [hasCelebrated, setHasCelebrated] = useState<boolean>(false);

  const handleInitEngine = useCallback((engine: BookEngineRef) => {
    bookRef.current = engine;
  }, []);

  // Zoom Lightbox Modal State
  const [zoomImage, setZoomImage] = useState<{
    src: string;
    alt: string;
    title?: string;
  } | null>(null);

  // Responsive scale & viewport fitting
  const handleResize = useCallback(() => {
    if (typeof window === "undefined") return;
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const mobile = vw < 1024;
    setIsMobile(mobile);

    if (mobile) {
      // Single page view (540 x 720)
      const availableW = vw - 24;
      const availableH = vh - 130;
      const scaleW = availableW / 540;
      const scaleH = availableH / 720;
      setScale(Math.min(scaleW, scaleH, 1));
    } else {
      // Dual spread view (1080 x 720)
      const availableW = vw - 48;
      const availableH = vh - 130; // Room for top badge & bottom toolbar
      const scaleW = availableW / 1080;
      const scaleH = availableH / 720;
      setScale(Math.min(scaleW, scaleH, 1));
    }
  }, []);

  useEffect(() => {
    setMounted(true);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [handleResize]);

  // Centering translation calculation
  const isFrontCover = currentPage === 0;
  const isBackCover = currentPage >= totalPages - 1;

  let shiftX = 0;
  if (!isMobile) {
    if (isFrontCover) {
      shiftX = -270;
    } else if (isBackCover) {
      shiftX = 270;
    }
  }

  const handleNextPage = useCallback(() => {
    bookRef.current?.flipNext();
  }, []);

  const handlePrevPage = useCallback(() => {
    bookRef.current?.flipPrev();
  }, []);

  const handleFirstPage = useCallback(() => {
    bookRef.current?.flip(0);
  }, []);

  const handleLastPage = useCallback(() => {
    bookRef.current?.flip(totalPages - 1);
  }, [totalPages]);

  const handleJumpToPage = useCallback((targetPageIndex: number) => {
    bookRef.current?.flip(targetPageIndex);
  }, []);

  const handleToggleFullscreen = useCallback(() => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {});
    } else if (document.exitFullscreen) {
      document.exitFullscreen();
    }
  }, []);

  const handleToggleMute = useCallback(() => {
    toggleSound();
  }, []);

  // Keyboard navigation hook
  useKeyboardNavigation({
    onNextPage: handleNextPage,
    onPrevPage: handlePrevPage,
    onFirstPage: handleFirstPage,
    onLastPage: handleLastPage,
    onToggleFullscreen: handleToggleFullscreen,
    onToggleMute: handleToggleMute,
    disabled: !!zoomImage,
  });

  // Page change handler & confetti trigger on final spread
  const handlePageChange = (pageIndex: number) => {
    setCurrentPage(pageIndex);

    // Trigger golden confetti celebration on reaching the final spreads (pages 21+)
    if (pageIndex >= totalPages - 3 && !hasCelebrated) {
      setHasCelebrated(true);
      triggerCelebrationConfetti();
    }
  };

  // Event delegation for clicking any chart image to zoom
  const handleStageClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const target = e.target as HTMLElement;
    const img =
      (target.tagName === "IMG" ? (target as HTMLImageElement) : null) ||
      target.closest("img");

    if (img && img.src) {
      const src = img.getAttribute("src") || img.src;
      const alt =
        img.getAttribute("alt") || img.alt || "Biểu đồ phân tích dữ liệu";

      // Ignore full-bleed cover templates from zoom
      if (
        src.includes("cover_front_template") ||
        src.includes("cover_back_template") ||
        src.includes("cover_inside_intro_template") ||
        src.includes("bg_coffee_plantation")
      ) {
        return;
      }

      setZoomImage({
        src,
        alt,
        title: alt,
      });
    }
  };

  return (
    <div className="relative w-screen h-screen overflow-hidden flex flex-col items-center justify-center select-none">
      {/* Top Header Badge */}
      <header className="fixed top-3 left-6 z-40 flex items-center gap-3 select-none">
        <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/80 text-[#241913] border border-amber-900/15 backdrop-blur-xl shadow-md">
          <span className="w-2 h-2 rounded-full bg-emerald-600 animate-pulse" />
          <span className="font-mono text-xs font-bold tracking-wider text-amber-900">
            {PROJECT_INFO.lab}
          </span>
          <span className="text-[10px] text-amber-950/60 font-mono hidden sm:inline">
            | {PROJECT_INFO.faculty}
          </span>
        </div>
      </header>

      {/* Book Stage Container with Auto-Scale, Centering Shift & Click-to-Zoom */}
      <main
        className="relative z-20 flex items-center justify-center w-full h-full overflow-hidden"
        onClick={handleStageClick}
      >
        {mounted && (
          <div
            className="flex items-center justify-center will-change-transform"
            style={{
              transform: `scale(${scale}) translateX(${shiftX}px)`,
              transformOrigin: "center center",
              transition: "transform 0.45s cubic-bezier(0.22, 1, 0.36, 1)",
            }}
          >
            <DynamicBookEngine
              ref={bookRef}
              onInitEngine={handleInitEngine}
              onPageChange={handlePageChange}
              initialPage={0}
            >
              {children}
            </DynamicBookEngine>
          </div>
        )}
      </main>

      {/* Floating Glass Navigation Toolbar */}
      <Toolbar
        currentPage={currentPage}
        totalPages={totalPages}
        onFirstPage={handleFirstPage}
        onPrevPage={handlePrevPage}
        onNextPage={handleNextPage}
        onLastPage={handleLastPage}
        onJumpToPage={handleJumpToPage}
      />

      {/* Lightbox Zoom Modal for Any Clicked Chart */}
      <ImageModal
        isOpen={!!zoomImage}
        src={zoomImage?.src || null}
        alt={zoomImage?.alt || null}
        title={zoomImage?.title}
        onClose={() => setZoomImage(null)}
      />
    </div>
  );
};

export default FlipBookStage;
