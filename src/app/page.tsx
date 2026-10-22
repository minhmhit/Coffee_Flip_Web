import React from "react";
import BackgroundLayer from "@/components/FlipBook/BackgroundLayer";
import FlipBookStage from "@/components/FlipBook/FlipBookStage";
import PageContainer from "@/components/FlipBook/PageContainer";

// Server Pages Components (Pages 1 to 12)
import CoverFront from "@/components/pages/CoverFront";
import Spread01Left from "@/components/pages/Spread01Left";
import Spread01Right from "@/components/pages/Spread01Right";
import Spread02Left from "@/components/pages/Spread02Left";
import Spread02Right from "@/components/pages/Spread02Right";
import Spread03Left from "@/components/pages/Spread03Left";
import Spread03Right from "@/components/pages/Spread03Right";
import Spread04Left from "@/components/pages/Spread04Left";
import Spread04Right from "@/components/pages/Spread04Right";
import Spread05Left from "@/components/pages/Spread05Left";
import Spread05Right from "@/components/pages/Spread05Right";
import CoverBack from "@/components/pages/CoverBack";

// Server Component (SSR by default in Next.js App Router)
export default function Home() {
  return (
    <div className="relative w-screen h-screen overflow-hidden">
      {/* Sunlit Harvest Background Layer (Concept from cover_back_template.png) */}
      <BackgroundLayer />

      {/* Interactive FlipBook Stage with auto-scale & centered pages */}
      <FlipBookStage totalPages={12}>
        {/* Page 1 (Index 0): Front Cover */}
        <PageContainer pageNumber={1} isCover={true} side="right">
          <CoverFront />
        </PageContainer>

        {/* Page 2 (Index 1): Spread 1 Left - Bìa Lót & Triết Lý Đồ Án */}
        <PageContainer
          pageNumber={2}
          side="left"
          headerTitle="THE STORY & MARKET ANATOMY"
          chapterBadge="SPREAD 01 · CHAPTER 1"
        >
          <Spread01Left />
        </PageContainer>

        {/* Page 3 (Index 2): Spread 1 Right - Cốt Truyện 2 Nhân Vật & Timeline 153 Tháng */}
        <PageContainer
          pageNumber={3}
          side="right"
          headerTitle="THE STORY & MARKET ANATOMY"
          chapterBadge="SPREAD 01 · CHAPTER 1"
        >
          <Spread01Right />
        </PageContainer>

        {/* Page 4 (Index 3): Spread 2 Left - KDD Pipeline 7 Bước */}
        <PageContainer
          pageNumber={4}
          side="left"
          headerTitle="THE ARCHITECTURE & KDD PIPELINE"
          chapterBadge="SPREAD 02 · CHAPTER 2"
        >
          <Spread02Left />
        </PageContainer>

        {/* Page 5 (Index 4): Spread 2 Right - Data Anatomy 153 Tháng & 6 Biến */}
        <PageContainer
          pageNumber={5}
          side="right"
          headerTitle="DATA ANATOMY 153 MONTHS"
          chapterBadge="SPREAD 02 · CHAPTER 2"
        >
          <Spread02Right />
        </PageContainer>

        {/* Page 6 (Index 5): Spread 3 Left - The 3-Sigma Dilemma */}
        <PageContainer
          pageNumber={6}
          side="left"
          headerTitle="THE 3-SIGMA DILEMMA"
          chapterBadge="SPREAD 03 · CHAPTER 3"
        >
          <Spread03Left />
        </PageContainer>

        {/* Page 7 (Index 6): Spread 3 Right - Feature Engineering & Ma Trận Pearson */}
        <PageContainer
          pageNumber={7}
          side="right"
          headerTitle="FEATURE ENGINEERING & CORRELATION"
          chapterBadge="SPREAD 03 · CHAPTER 3"
        >
          <Spread03Right />
        </PageContainer>

        {/* Page 8 (Index 7): Spread 4 Left - Đấu Trường Loại Trừ Biến Stepwise */}
        <PageContainer
          pageNumber={8}
          side="left"
          headerTitle="STEPWISE BACKWARD ELIMINATION"
          chapterBadge="SPREAD 04 · CHAPTER 4"
        >
          <Spread04Left />
        </PageContainer>

        {/* Page 9 (Index 8): Spread 4 Right - Phương Trình Vàng OLS Thực Nghiệm */}
        <PageContainer
          pageNumber={9}
          side="right"
          headerTitle="THE GOLDEN EQUATION OLS"
          chapterBadge="SPREAD 04 · CHAPTER 4"
        >
          <Spread04Right />
        </PageContainer>

        {/* Page 10 (Index 9): Spread 5 Left - The 4 Guardrails Gauss-Markov */}
        <PageContainer
          pageNumber={10}
          side="left"
          headerTitle="THE 4 GAUSS-MARKOV GUARDRAILS"
          chapterBadge="SPREAD 05 · CHAPTER 5"
        >
          <Spread05Left />
        </PageContainer>

        {/* Page 11 (Index 10): Spread 5 Right - The Cure: Khiên Bảo Vệ White HC3 Robust */}
        <PageContainer
          pageNumber={11}
          side="right"
          headerTitle="THE CURE: WHITE HC3 ROBUST"
          chapterBadge="SPREAD 05 · CHAPTER 5"
        >
          <Spread05Right />
        </PageContainer>

        {/* Page 12 (Index 11): Back Cover - Lời Cảm Ơn & Thông Tin Nhóm */}
        <PageContainer pageNumber={12} isCover={true} side="left">
          <CoverBack />
        </PageContainer>
      </FlipBookStage>
    </div>
  );
}
