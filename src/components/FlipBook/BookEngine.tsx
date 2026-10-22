"use client";

import React, {
  forwardRef,
  useImperativeHandle,
  useRef,
  useState,
  useEffect,
} from "react";
import HTMLFlipBook from "react-pageflip";
import { playPageFlipSound } from "@/lib/audio";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const FlipBook = HTMLFlipBook as any;

export interface BookEngineRef {
  flipNext: () => void;
  flipPrev: () => void;
  flip: (pageIndex: number) => void;
  getCurrentPageIndex: () => number;
  getPageCount: () => number;
}

interface BookEngineProps {
  children: React.ReactNode;
  onPageChange?: (pageIndex: number) => void;
  initialPage?: number;
}

export const BookEngine = forwardRef<BookEngineRef, BookEngineProps>(
  ({ children, onPageChange, initialPage = 0 }, ref) => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const flipBookRef = useRef<any>(null);
    const [isMobile, setIsMobile] = useState<boolean>(false);
    const [mounted, setMounted] = useState<boolean>(false);

    useEffect(() => {
      setMounted(true);
      const checkScreen = () => {
        setIsMobile(window.innerWidth < 1024);
      };
      checkScreen();
      window.addEventListener("resize", checkScreen);
      return () => window.removeEventListener("resize", checkScreen);
    }, []);

    useImperativeHandle(ref, () => ({
      flipNext: () => {
        if (flipBookRef.current?.pageFlip) {
          flipBookRef.current.pageFlip().flipNext();
        }
      },
      flipPrev: () => {
        if (flipBookRef.current?.pageFlip) {
          flipBookRef.current.pageFlip().flipPrev();
        }
      },
      flip: (pageIndex: number) => {
        if (flipBookRef.current?.pageFlip) {
          flipBookRef.current.pageFlip().flip(pageIndex);
        }
      },
      getCurrentPageIndex: () => {
        return flipBookRef.current?.pageFlip()?.getCurrentPageIndex() ?? 0;
      },
      getPageCount: () => {
        return flipBookRef.current?.pageFlip()?.getPageCount() ?? 0;
      },
    }));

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
          maxWidth={600}
          minHeight={450}
          maxHeight={800}
          maxShadowOpacity={0.8}
          showCover={true}
          mobileScrollSupport={false}
          flippingTime={800}
          usePortrait={isMobile}
          startPage={initialPage}
          drawShadow={true}
          onFlip={handleFlip}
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
