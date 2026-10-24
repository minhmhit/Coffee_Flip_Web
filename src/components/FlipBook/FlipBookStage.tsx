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
import { ChevronLeft, ChevronRight, GraduationCap } from "lucide-react";

// Dynamic import of BookEngine with ssr: false
const DynamicBookEngine = dynamic(() => import("./BookEngine"), {
  ssr: false,
  loading: () => (
    <div className="flex flex-col items-center justify-center w-[540px] md:w-[1080px] h-[720px] bg-ivory-base/90 rounded-2xl border border-slate-border text-teal-slate gap-4 shadow-book-dual">
      <div className="w-10 h-10 border-4 border-sage-accent border-t-transparent rounded-full animate-spin" />
      <span className="font-sans text-xs tracking-wider uppercase font-semibold text-primary-slate">
        Đang khởi tạo Ivory Slate Academic Book Engine...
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
      const availableH = vh - 130; // Room for top bar & bottom toolbar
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

  const hoverTimerRef = useRef<NodeJS.Timeout | null>(null);

  // Check if image is a full-bleed cover/background rather than an analytical chart
  const isCoverOrTemplateImage = (src: string) => {
    return (
      src.includes("cover_front_template") ||
      src.includes("cover_back_template") ||
      src.includes("cover_inside_intro_template") ||
      src.includes("bg_coffee_plantation")
    );
  };

  // Auto-zoom when hovering over any chart image for ~180ms
  const handlePointerOver = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      const target = e.target as HTMLElement;
      const img =
        (target.tagName === "IMG" ? (target as HTMLImageElement) : null) ||
        target.closest("img");

      if (img && img.src) {
        const src = img.getAttribute("src") || img.src;
        if (isCoverOrTemplateImage(src)) return;

        if (zoomImage && zoomImage.src === src) return;

        if (hoverTimerRef.current) clearTimeout(hoverTimerRef.current);
        hoverTimerRef.current = setTimeout(() => {
          const alt =
            img.getAttribute("alt") || img.alt || "Biểu đồ phân tích dữ liệu";
          setZoomImage({
            src,
            alt,
            title: alt,
          });
        }, 180);
      }
    },
    [zoomImage]
  );

  const handlePointerOut = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      const related = e.relatedTarget as HTMLElement | null;
      if (related && (related.tagName === "IMG" || related.closest("img"))) {
        return;
      }

      if (hoverTimerRef.current) {
        clearTimeout(hoverTimerRef.current);
        hoverTimerRef.current = null;
      }
    },
    []
  );

  // Capture phase interceptor: Stop propagation so StPageFlip does NOT flip the page on laptop/desktop!
  const handleChartCapture = useCallback((e: React.SyntheticEvent) => {
    const target = e.target as HTMLElement;
    const img =
      (target.tagName === "IMG" ? (target as HTMLImageElement) : null) ||
      target.closest("img");

    if (img && img.src) {
      const src = img.getAttribute("src") || img.src;
      if (isCoverOrTemplateImage(src)) return;

      // Halt propagation immediately before StPageFlip receives mousedown/pointerdown/click
      e.stopPropagation();

      if (e.type === "click") {
        if (hoverTimerRef.current) clearTimeout(hoverTimerRef.current);
        const alt =
          img.getAttribute("alt") || img.alt || "Biểu đồ phân tích dữ liệu";
        setZoomImage({
          src,
          alt,
          title: alt,
        });
      }
    }
  }, []);

  return (
    <div className="relative w-screen h-screen overflow-hidden flex flex-col items-center justify-center select-none bg-transparent">
      {/* Top Academic Header Pill Bar (as featured in Academic Mockup) */}
      <header className="fixed top-3 left-6 z-40 flex items-center gap-3 select-none">
        <div className="flex items-center gap-3 px-4 py-2 rounded-xl sm:rounded-full bg-white/90 text-teal-slate border border-slate-border backdrop-blur-xl shadow-sm">
          <div className="flex items-center gap-2">
            <span className="p-1 rounded-full bg-sage-light text-deep-forest border border-sage-accent/30 flex items-center justify-center">
              <GraduationCap className="w-3.5 h-3.5 text-deep-forest" />
            </span>
            <span className="font-serif font-bold text-xs tracking-normal text-deep-forest">
              {PROJECT_INFO.lab}
            </span>
          </div>

          <div className="w-px h-3.5 bg-[#606B70]/20" />

          {/* Quick Page Stepper */}
          <div className="flex items-center gap-1 font-mono text-xs text-primary-slate">
            <button
              onClick={handlePrevPage}
              disabled={currentPage <= 0}
              className="hover:text-deep-forest disabled:opacity-30 p-0.5"
              title="Trang trước"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
            </button>
            <span className="font-semibold text-teal-slate px-1">
              {currentPage + 1} / {totalPages}
            </span>
            <button
              onClick={handleNextPage}
              disabled={currentPage >= totalPages - 1}
              className="hover:text-deep-forest disabled:opacity-30 p-0.5"
              title="Trang sau"
            >
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </header>

      {/* Book Stage Container with Auto-Scale, Centering Shift & Hover-to-Zoom */}
      <main
        className="relative z-20 flex items-center justify-center w-full h-full overflow-hidden"
        onPointerOver={handlePointerOver}
        onPointerOut={handlePointerOut}
        onPointerDownCapture={handleChartCapture}
        onMouseDownCapture={handleChartCapture}
        onClickCapture={handleChartCapture}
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
