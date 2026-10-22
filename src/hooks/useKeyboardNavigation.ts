"use client";

import { useEffect, useCallback } from "react";

export interface KeyboardNavigationOptions {
  onNextPage: () => void;
  onPrevPage: () => void;
  onFirstPage: () => void;
  onLastPage: () => void;
  onToggleFullscreen?: () => void;
  onToggleMute?: () => void;
  disabled?: boolean;
}

export function useKeyboardNavigation({
  onNextPage,
  onPrevPage,
  onFirstPage,
  onLastPage,
  onToggleFullscreen,
  onToggleMute,
  disabled = false,
}: KeyboardNavigationOptions) {
  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (disabled) return;

      // Ignore when user is typing in form inputs
      const target = e.target as HTMLElement;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.isContentEditable)
      ) {
        return;
      }

      switch (e.key) {
        case "ArrowRight":
        case "PageDown":
          e.preventDefault();
          onNextPage();
          break;

        case " ":
          if (e.shiftKey) {
            e.preventDefault();
            onPrevPage();
          } else {
            e.preventDefault();
            onNextPage();
          }
          break;

        case "ArrowLeft":
        case "PageUp":
          e.preventDefault();
          onPrevPage();
          break;

        case "Home":
          e.preventDefault();
          onFirstPage();
          break;

        case "End":
          e.preventDefault();
          onLastPage();
          break;

        case "f":
        case "F":
          if (onToggleFullscreen) {
            e.preventDefault();
            onToggleFullscreen();
          }
          break;

        case "m":
        case "M":
          if (onToggleMute) {
            e.preventDefault();
            onToggleMute();
          }
          break;

        default:
          break;
      }
    },
    [
      disabled,
      onNextPage,
      onPrevPage,
      onFirstPage,
      onLastPage,
      onToggleFullscreen,
      onToggleMute,
    ]
  );

  useEffect(() => {
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [handleKeyDown]);
}

export default useKeyboardNavigation;
