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
      side = pageNumber % 2 === 0 ? "left" : "right",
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
          "relative w-[540px] h-[720px] select-none overflow-hidden bg-ivory-base text-teal-slate",
          // Gentle academic spine crease
          isLeft ? "book-spine-left" : "book-spine-right",
          // Refined academic slate border
          "border border-slate-border",
          className
        )}
        style={{
          boxSizing: "border-box",
        }}
      >
        {/* Academic Header Ribbon - Clean Editorial Layout */}
        {!isCover && headerTitle && (
          <header className="absolute top-0 left-0 right-0 h-[38px] z-30 flex items-center justify-between px-6 text-[10px] uppercase font-sans tracking-widest border-b border-[#606B70]/15 bg-ivory-base/90 backdrop-blur-xs">
            <span className="text-primary-slate font-medium flex items-center gap-2">
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-sage-accent" />
              {chapterBadge || "DA-SGU · KDD 2026"}
            </span>
            <span className="text-deep-forest font-serif italic text-xs tracking-normal truncate max-w-[280px]">
              {headerTitle}
            </span>
          </header>
        )}

        {/* Main Content Area - Fixed between Header and Footer Ribbons */}
        <main
          className={clsx(
            "absolute left-0 right-0 z-20 overflow-hidden flex flex-col justify-between",
            isCover
              ? "inset-0 p-0"
              : clsx(
                  "px-6 py-3.5",
                  headerTitle ? "top-[38px]" : "top-0",
                  showFooter ? "bottom-[38px]" : "bottom-0"
                )
          )}
        >
          {children}
        </main>

        {/* Footer Ribbon with Page Number - Strict Academic Format */}
        {showFooter && (
          <footer className="absolute bottom-0 left-0 right-0 h-[38px] z-30 flex items-center justify-between px-6 border-t border-[#606B70]/15 text-[10px] font-sans text-primary-slate bg-ivory-base/90 backdrop-blur-xs">
            {isLeft ? (
              <>
                <span className="font-mono font-bold text-teal-slate tracking-widest text-xs">
                  PAGE {pageNumber.toString().padStart(2, "0")}
                </span>
                <span className="tracking-widest text-[9px] uppercase font-medium text-primary-slate/85">
                  COFFEE MARKET ANATOMY · SGU DATA INTELLIGENCE LAB
                </span>
              </>
            ) : (
              <>
                <span className="tracking-widest text-[9px] uppercase font-medium text-primary-slate/85">
                  COFFEE MARKET ANATOMY · SGU DATA INTELLIGENCE LAB
                </span>
                <span className="font-mono font-bold text-teal-slate tracking-widest text-xs">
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
