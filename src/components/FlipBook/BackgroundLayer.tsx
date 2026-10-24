import React from "react";
import Image from "next/image";

export const BackgroundLayer: React.FC = () => {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden select-none bg-[#1a231f]">
      {/* Coffee Plantation Daytime Panorama */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/bg_coffee_plantation_panorama.png"
          alt="Sunlit Coffee Plantation Panorama"
          fill
          priority
          className="object-cover object-center filter brightness-[0.88] contrast-[1.08] scale-[1.02]"
        />
      </div>

      {/* Subtle vignette and focus overlay so the coffee plantation is clearly visible while the Ivory book pops */}
      <div className="absolute inset-0 z-1 bg-gradient-to-t from-black/45 via-transparent to-black/30" />
      <div className="absolute inset-0 z-2 bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0.08)_0%,rgba(0,0,0,0.48)_100%)] backdrop-blur-[1px]" />
    </div>
  );
};

export default BackgroundLayer;
