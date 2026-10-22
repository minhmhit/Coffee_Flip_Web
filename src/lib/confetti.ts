import confetti from "canvas-confetti";

export function triggerCelebrationConfetti() {
  const colors = ["#fbbf24", "#f59e0b", "#71fdbf", "#4cd7f6", "#fff1ea"];

  // Burst from left
  confetti({
    particleCount: 65,
    angle: 60,
    spread: 55,
    origin: { x: 0, y: 0.75 },
    colors,
    zIndex: 9999,
  });

  // Burst from right
  confetti({
    particleCount: 65,
    angle: 120,
    spread: 55,
    origin: { x: 1, y: 0.75 },
    colors,
    zIndex: 9999,
  });

  // Center golden star burst
  setTimeout(() => {
    confetti({
      particleCount: 40,
      spread: 100,
      origin: { y: 0.6 },
      colors: ["#fbbf24", "#fef08a", "#ffffff"],
      shapes: ["circle"],
      zIndex: 9999,
    });
  }, 300);
}
