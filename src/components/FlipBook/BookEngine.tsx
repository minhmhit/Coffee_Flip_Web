"use client";

import React, {
  forwardRef,
  useImperativeHandle,
  useRef,
  useState,
  useEffect,
  useCallback,
  useMemo,
} from "react";
import HTMLFlipBook from "react-pageflip";
import { playPageFlipSound } from "@/lib/audio";

const FlipBook = HTMLFlipBook as any;

export interface BookEngineRef {
  flipNext: () => void;
  flipPrev: () => void;
  flip: (pageIndex: number) => void;
  turnToNextPage?: () => void;
  turnToPrevPage?: () => void;
  turnToPage?: (pageIndex: number) => void;
  getCurrentPageIndex: () => number;
  getPageCount: () => number;
}

export interface BookEngineProps {
  children: React.ReactNode;
  onPageChange?: (pageIndex: number) => void;
  onInitEngine?: (engine: BookEngineRef) => void;
  initialPage?: number;
}

export const BookEngine = forwardRef<BookEngineRef, BookEngineProps>(
  ({ children, onPageChange, onInitEngine, initialPage = 0 }, ref) => {
    const flipBookRef = useRef<any>(null);
    const [isMobile, setIsMobile] = useState<boolean>(false);
    const [mounted, setMounted] = useState<boolean>(false);

    const getPageFlip = useCallback(() => {
      if (!flipBookRef.current) return null;
      try {
        if (typeof flipBookRef.current.pageFlip === "function") {
          return flipBookRef.current.pageFlip();
        }
        return flipBookRef.current.pageFlip || null;
      } catch (err) {
        console.warn("Could not get pageFlip instance:", err);
        return null;
      }
    }, []);

    const engineApi: BookEngineRef = React.useMemo(
      () => ({
        flipNext: () => {
          const pf = getPageFlip();
          if (!pf) return;
          try {
            pf.flipNext("top");
          } catch (err) {
            console.warn("flipNext fallback to turnToNextPage", err);
            try {
              pf.turnToNextPage?.();
            } catch {}
          }
        },
        flipPrev: () => {
          const pf = getPageFlip();
          if (!pf) return;
          try {
            pf.flipPrev("top");
          } catch (err) {
            console.warn("flipPrev fallback to turnToPrevPage", err);
            try {
              pf.turnToPrevPage?.();
            } catch {}
          }
        },
        flip: (pageIndex: number) => {
          const pf = getPageFlip();
          if (!pf) return;
          try {
            pf.flip(pageIndex, "top");
          } catch (err) {
            console.warn("flip fallback to turnToPage", err);
            try {
              pf.turnToPage?.(pageIndex);
            } catch {}
          }
        },
        turnToNextPage: () => {
          const pf = getPageFlip();
          pf?.turnToNextPage?.();
        },
        turnToPrevPage: () => {
          const pf = getPageFlip();
          pf?.turnToPrevPage?.();
        },
        turnToPage: (pageIndex: number) => {
          const pf = getPageFlip();
          pf?.turnToPage?.(pageIndex);
        },
        getCurrentPageIndex: () => {
          const pf = getPageFlip();
          return pf?.getCurrentPageIndex?.() ?? 0;
        },
        getPageCount: () => {
          const pf = getPageFlip();
          return pf?.getPageCount?.() ?? 0;
        },
      }),
      [getPageFlip]
    );

    useImperativeHandle(ref, () => engineApi, [engineApi]);

    useEffect(() => {
      setMounted(true);
      const checkScreen = () => {
        setIsMobile(window.innerWidth < 1024);
      };
      checkScreen();
      window.addEventListener("resize", checkScreen);
      return () => window.removeEventListener("resize", checkScreen);
    }, []);

    useEffect(() => {
      if (mounted && onInitEngine) {
        onInitEngine(engineApi);
      }
    }, [mounted, onInitEngine, engineApi]);

    const handleFlipInit = useCallback(() => {
      if (onInitEngine) {
        onInitEngine(engineApi);
      }
    }, [onInitEngine, engineApi]);

    const handleFlip = (e: { data: number }) => {
      playPageFlipSound();
      if (onPageChange) {
        onPageChange(e.data);
      }
    };

    if (!mounted) {
      return (
        <div className="flex items-center justify-center w-[1080px] h-[720px] bg-espresso-surface/50 rounded-lg border border-espresso-border text-gold-primary animate-pulse font-mono text-sm">
          Đang khởi tạo Espresso Lumina Book Engine...
        </div>
      );
    }

    return (
      <div className="relative flex items-center justify-center w-full h-full max-w-[1200px] max-h-[85vh] select-none">
        <FlipBook
          ref={flipBookRef}
          width={540}
          height={720}
          size="fixed"
          minWidth={320}
          maxWidth={540}
          minHeight={450}
          maxHeight={720}
          maxShadowOpacity={0.8}
          showCover={true}
          mobileScrollSupport={false}
          flippingTime={800}
          usePortrait={isMobile}
          startPage={initialPage}
          drawShadow={true}
          onFlip={handleFlip}
          onInit={handleFlipInit}
          className="book-wrapper"
          style={{ margin: "0 auto" }}
        >
          {children}
        </FlipBook>
      </div>
    );
  }
);

BookEngine.displayName = "BookEngine";

export default BookEngine;
