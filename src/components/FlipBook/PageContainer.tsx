"use client";

import React, { forwardRef } from "react";
import clsx from "clsx";

export interface PageContainerProps {
  pageNumber: number;
  isCover?: boolean;
  side?: "left" | "right";
  children: React.ReactNode;
  className?: string;
  headerTitle?: string;
  chapterBadge?: string;
  showFooter?: boolean;
}

export const PageContainer = forwardRef<HTMLDivElement, PageContainerProps>(
  (
    {
      pageNumber,
      isCover = false,
      side = pageNumber % 2 === 0 ? "right" : "left",
      children,
      className,
      headerTitle,
      chapterBadge,
      showFooter = !isCover,
    },
    ref
  ) => {
    const isLeft = side === "left";

    return (
      <div
        ref={ref}
        data-density={isCover ? "hard" : "soft"}
        className={clsx(
          "relative w-[540px] h-[720px] select-none overflow-hidden bg-espresso-surface text-cream-text flex flex-col justify-between",
          // Spine shadow simulation
          isLeft ? "book-spine-left" : "book-spine-right",
          // Outer subtle gold foil border
          "border border-espresso-border",
          className
        )}
        style={{
          boxSizing: "border-box",
        }}
      >
        {/* Subtle Ambient Grain & Inner Bevel */}
        <div className="pointer-events-none absolute inset-0 paper-vignette opacity-70 z-10" />

        {/* Dynamic Header Ribbon (if not cover) */}
        {!isCover && headerTitle && (
          <header className="relative z-20 flex items-center justify-between px-6 pt-5 pb-2 text-[10px] uppercase font-mono tracking-wider border-b border-white/5">
            <span className="text-gold-primary font-semibold flex items-center gap-2">
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-gold-primary animate-pulse" />
              {chapterBadge || "DA-SGU · KDD 2026"}
            </span>
            <span className="text-cream-muted/70 truncate max-w-[280px]">
              {headerTitle}
            </span>
          </header>
        )}

        {/* Main Content Area */}
        <main
          className={clsx(
            "relative z-20 flex-1 flex flex-col overflow-hidden min-h-0",
            isCover ? "p-0" : "px-6 py-4"
          )}
        >
          {children}
        </main>

        {/* Footer Ribbon with Page Number */}
        {showFooter && (
          <footer className="relative z-20 flex items-center justify-between px-6 py-3 border-t border-white/5 text-[10px] font-mono text-cream-muted/60">
            {isLeft ? (
              <>
                <span className="font-bold text-gold-primary tracking-widest">
                  PAGE {pageNumber.toString().padStart(2, "0")}
                </span>
                <span className="tracking-wider text-[9px] uppercase">
                  COFFEE MARKET ANATOMY · 2014-2026
                </span>
              </>
            ) : (
              <>
                <span className="tracking-wider text-[9px] uppercase">
                  SGU DATA INTELLIGENCE LAB
                </span>
                <span className="font-bold text-gold-primary tracking-widest">
                  PAGE {pageNumber.toString().padStart(2, "0")}
                </span>
              </>
            )}
          </footer>
        )}
      </div>
    );
  }
);

PageContainer.displayName = "PageContainer";

export default PageContainer;
