import React from "react";
import Image from "next/image";

export const BackgroundLayer: React.FC = () => {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden select-none bg-[#fff8f5]">
      {/* Coffee Plantation Daytime Panorama */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/bg_coffee_plantation_panorama.png"
          alt="Sunlit Coffee Plantation Panorama"
          fill
          priority
          className="object-cover object-center filter brightness-[0.98] contrast-[1.03] scale-[1.02]"
        />
      </div>

      {/* Sunlit Radiance & Warm Parchment Overlays (Concept from cover_back_template.png) */}
      <div className="absolute inset-0 z-1 bg-gradient-to-t from-[#fff8f5]/92 via-[#fff1ea]/65 to-[#fff8f5]/35 backdrop-blur-[5px]" />
      <div className="absolute inset-0 z-2 bg-[radial-gradient(circle_at_50%_40%,rgba(255,255,255,0.55)_0%,rgba(249,228,217,0.35)_55%,rgba(36,25,19,0.15)_100%)]" />

      {/* Subtle Top & Bottom Vignette for depth */}
      <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#241913]/15 to-transparent z-3" />
      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#241913]/25 to-transparent z-3" />
    </div>
  );
};

export default BackgroundLayer;
