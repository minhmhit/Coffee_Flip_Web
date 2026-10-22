import React from "react";
import BackgroundLayer from "@/components/FlipBook/BackgroundLayer";
import FlipBookStage from "@/components/FlipBook/FlipBookStage";
import PageContainer from "@/components/FlipBook/PageContainer";
import CoverFront from "@/components/pages/CoverFront";
import Spread01Left from "@/components/pages/Spread01Left";
import Spread01Right from "@/components/pages/Spread01Right";
import CoverBack from "@/components/pages/CoverBack";

// Server Component (SSR by default in Next.js App Router)
export default function Home() {
  return (
    <div className="relative w-screen h-screen overflow-hidden">
      {/* Sunlit Harvest Background Layer (Concept from cover_back_template.png) */}
      <BackgroundLayer />

      {/* Interactive FlipBook Stage with auto-scale & centered pages */}
      <FlipBookStage totalPages={4}>
        {/* Page 1: Front Cover */}
        <PageContainer pageNumber={1} isCover={true} side="right">
          <CoverFront />
        </PageContainer>

        {/* Page 2: Spread 1 Left - Cuộc gặp gỡ Buôn Hồ */}
        <PageContainer
          pageNumber={2}
          side="left"
          headerTitle="THE STORY & MARKET ANATOMY"
          chapterBadge="SPREAD 01 · CHAPTER 1"
        >
          <Spread01Left />
        </PageContainer>

        {/* Page 3: Spread 1 Right - Phương trình vàng OLS */}
        <PageContainer
          pageNumber={3}
          side="right"
          headerTitle="THE ARCHITECTURE & KDD PIPELINE"
          chapterBadge="SPREAD 01 · CHAPTER 1"
        >
          <Spread01Right />
        </PageContainer>

        {/* Page 4: Back Cover - Lời cảm ơn & thông tin nhóm */}
        <PageContainer pageNumber={4} isCover={true} side="left">
          <CoverBack />
        </PageContainer>
      </FlipBookStage>
    </div>
  );
}
