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
          "relative w-[540px] h-[720px] select-none overflow-hidden bg-espresso-surface text-cream-text",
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

        {/* Dynamic Header Ribbon - Fixed to Top */}
        {!isCover && headerTitle && (
          <header className="absolute top-0 left-0 right-0 h-[44px] z-30 flex items-center justify-between px-6 text-[10px] uppercase font-mono tracking-wider border-b border-white/5 bg-espresso-surface/85 backdrop-blur-sm">
            <span className="text-gold-primary font-semibold flex items-center gap-2">
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-gold-primary animate-pulse" />
              {chapterBadge || "DA-SGU · KDD 2026"}
            </span>
            <span className="text-cream-muted/70 truncate max-w-[280px]">
              {headerTitle}
            </span>
          </header>
        )}

        {/* Main Content Area - Fixed between Top Ribbon and Bottom Footer */}
        <main
          className={clsx(
            "absolute left-0 right-0 z-20 overflow-hidden flex flex-col justify-between",
            isCover
              ? "inset-0 p-0"
              : clsx(
                  "px-6 py-3.5",
                  headerTitle ? "top-[44px]" : "top-0",
                  showFooter ? "bottom-[42px]" : "bottom-0"
                )
          )}
        >
          {children}
        </main>

        {/* Footer Ribbon with Page Number - Fixed Strictly to Bottom */}
        {showFooter && (
          <footer className="absolute bottom-0 left-0 right-0 h-[42px] z-30 flex items-center justify-between px-6 border-t border-white/5 text-[10px] font-mono text-cream-muted/60 bg-espresso-surface/85 backdrop-blur-sm">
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
