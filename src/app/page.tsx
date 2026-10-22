import React from "react";
import BackgroundLayer from "@/components/FlipBook/BackgroundLayer";
import FlipBookStage from "@/components/FlipBook/FlipBookStage";
import PageContainer from "@/components/FlipBook/PageContainer";

// Server Pages Components (24 Pages: Front Cover, Spreads 1-11, Bonus, Back Cover)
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
import Spread06Left from "@/components/pages/Spread06Left";
import Spread06Right from "@/components/pages/Spread06Right";
import Spread07Left from "@/components/pages/Spread07Left";
import Spread07Right from "@/components/pages/Spread07Right";
import Spread08Left from "@/components/pages/Spread08Left";
import Spread08Right from "@/components/pages/Spread08Right";
import Spread09Left from "@/components/pages/Spread09Left";
import Spread09Right from "@/components/pages/Spread09Right";
import Spread10Left from "@/components/pages/Spread10Left";
import Spread10Right from "@/components/pages/Spread10Right";
import Spread11Left from "@/components/pages/Spread11Left";
import Spread11Right from "@/components/pages/Spread11Right";
import CoverBack from "@/components/pages/CoverBack";

// Server Component (SSR by default in Next.js App Router)
export default function Home() {
  return (
    <div className="relative w-screen h-screen overflow-hidden">
      {/* Sunlit Harvest Background Layer */}
      <BackgroundLayer />

      {/* Interactive FlipBook Stage with auto-scale & centered pages */}
      <FlipBookStage totalPages={24}>
        {/* Page 01 (Index 0): Front Cover */}
        <PageContainer pageNumber={1} isCover={true} side="right">
          <CoverFront />
        </PageContainer>

        {/* Page 02 (Index 1): Spread 1 Left - Bìa Lót & Triết Lý Đồ Án */}
        <PageContainer
          pageNumber={2}
          side="left"
          headerTitle="THE STORY & MARKET ANATOMY"
          chapterBadge="SPREAD 01 · CHAPTER 1"
        >
          <Spread01Left />
        </PageContainer>

        {/* Page 03 (Index 2): Spread 1 Right - Cốt Truyện 2 Nhân Vật & Timeline 153 Tháng */}
        <PageContainer
          pageNumber={3}
          side="right"
          headerTitle="THE STORY & MARKET ANATOMY"
          chapterBadge="SPREAD 01 · CHAPTER 1"
        >
          <Spread01Right />
        </PageContainer>

        {/* Page 04 (Index 3): Spread 2 Left - KDD Pipeline 7 Bước */}
        <PageContainer
          pageNumber={4}
          side="left"
          headerTitle="THE ARCHITECTURE & KDD PIPELINE"
          chapterBadge="SPREAD 02 · CHAPTER 2"
        >
          <Spread02Left />
        </PageContainer>

        {/* Page 05 (Index 4): Spread 2 Right - Data Anatomy 153 Tháng & 6 Biến */}
        <PageContainer
          pageNumber={5}
          side="right"
          headerTitle="DATA ANATOMY 153 MONTHS"
          chapterBadge="SPREAD 02 · CHAPTER 2"
        >
          <Spread02Right />
        </PageContainer>

        {/* Page 06 (Index 5): Spread 3 Left - The 3-Sigma Dilemma */}
        <PageContainer
          pageNumber={6}
          side="left"
          headerTitle="THE 3-SIGMA DILEMMA"
          chapterBadge="SPREAD 03 · CHAPTER 3"
        >
          <Spread03Left />
        </PageContainer>

        {/* Page 07 (Index 6): Spread 3 Right - Feature Engineering & Ma Trận Pearson */}
        <PageContainer
          pageNumber={7}
          side="right"
          headerTitle="FEATURE ENGINEERING & CORRELATION"
          chapterBadge="SPREAD 03 · CHAPTER 3"
        >
          <Spread03Right />
        </PageContainer>

        {/* Page 08 (Index 7): Spread 4 Left - Đấu Trường Loại Trừ Biến Stepwise */}
        <PageContainer
          pageNumber={8}
          side="left"
          headerTitle="STEPWISE BACKWARD ELIMINATION"
          chapterBadge="SPREAD 04 · CHAPTER 4"
        >
          <Spread04Left />
        </PageContainer>

        {/* Page 09 (Index 8): Spread 4 Right - Phương Trình Vàng OLS Thực Nghiệm */}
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

        {/* Page 11 (Index 10): Spread 5 Right - The Cure: Khiên Bảo Vệ White HC3 */}
        <PageContainer
          pageNumber={11}
          side="right"
          headerTitle="THE CURE: WHITE HC3 ROBUST"
          chapterBadge="SPREAD 05 · CHAPTER 5"
        >
          <Spread05Right />
        </PageContainer>

        {/* Page 12 (Index 11): Spread 6 Left - Hồi Quy Đa Thức Phi Tuyến Bivariate */}
        <PageContainer
          pageNumber={12}
          side="left"
          headerTitle="NON-LINEAR BIVARIATE POLYNOMIAL"
          chapterBadge="SPREAD 06 · CHAPTER 6"
        >
          <Spread06Left />
        </PageContainer>

        {/* Page 13 (Index 12): Spread 6 Right - Machine Learning Leaderboard */}
        <PageContainer
          pageNumber={13}
          side="right"
          headerTitle="MACHINE LEARNING BENCHMARK"
          chapterBadge="SPREAD 06 · CHAPTER 6"
        >
          <Spread06Right />
        </PageContainer>

        {/* Page 14 (Index 13): Spread 7 Left - Out-of-sample Testing 31 Tháng */}
        <PageContainer
          pageNumber={14}
          side="left"
          headerTitle="OUT-OF-SAMPLE EMPIRICAL TEST"
          chapterBadge="SPREAD 07 · CHAPTER 7"
        >
          <Spread07Left />
        </PageContainer>

        {/* Page 15 (Index 14): Spread 7 Right - 3 Kịch Bản Tương Lai Tháng 10/2026 */}
        <PageContainer
          pageNumber={15}
          side="right"
          headerTitle="OCTOBER 2026 STRESS TESTING"
          chapterBadge="SPREAD 07 · CHAPTER 7"
        >
          <Spread07Right />
        </PageContainer>

        {/* Page 16 (Index 15): Spread 8 Left - K-Means Clustering Elbow & Silhouette */}
        <PageContainer
          pageNumber={16}
          side="left"
          headerTitle="UNSUPERVISED LEARNING: K-MEANS"
          chapterBadge="SPREAD 08 · CHAPTER 8"
        >
          <Spread08Left />
        </PageContainer>

        {/* Page 17 (Index 16): Spread 8 Right - Hồ Sơ 3 Thời Kỳ Thị Trường 12 Năm */}
        <PageContainer
          pageNumber={17}
          side="right"
          headerTitle="THE 3 MARKET REGIMES (12 YEARS)"
          chapterBadge="SPREAD 08 · CHAPTER 8"
        >
          <Spread08Right />
        </PageContainer>

        {/* Page 18 (Index 17): Spread 9 Left - Cây Quyết Định CART Classification */}
        <PageContainer
          pageNumber={18}
          side="left"
          headerTitle="DECISION TREE CLASSIFICATION"
          chapterBadge="SPREAD 09 · CHAPTER 9"
        >
          <Spread09Left />
        </PageContainer>

        {/* Page 19 (Index 18): Spread 9 Right - 5 Bộ Luật Kinh Doanh Thực Chiến */}
        <PageContainer
          pageNumber={19}
          side="right"
          headerTitle="5 BUSINESS IF-THEN RULES"
          chapterBadge="SPREAD 09 · CHAPTER 9"
        >
          <Spread09Right />
        </PageContainer>

        {/* Page 20 (Index 19): Spread 10 Left - 3 Trụ Cột Sinh Kế Thực Tiễn */}
        <PageContainer
          pageNumber={20}
          side="left"
          headerTitle="3 ACTIONABLE PILLARS FOR LIVELIHOOD"
          chapterBadge="SPREAD 10 · CHAPTER 10"
        >
          <Spread10Left />
        </PageContainer>

        {/* Page 21 (Index 20): Spread 10 Right - Hướng Phát Triển Tương Lai */}
        <PageContainer
          pageNumber={21}
          side="right"
          headerTitle="FUTURE HORIZONS: AGRI-TECH & AI"
          chapterBadge="SPREAD 10 · CHAPTER 10"
        >
          <Spread10Right />
        </PageContainer>

        {/* Page 22 (Index 21): Spread 11 Left - Lời Tri Ân Thầy Cô & Khoa CNTT SGU */}
        <PageContainer
          pageNumber={22}
          side="left"
          headerTitle="ACKNOWLEDGEMENTS & EPILOGUE"
          chapterBadge="SPREAD 11 · EPILOGUE"
        >
          <Spread11Left />
        </PageContainer>

        {/* Page 23 (Index 22): Spread 11 Right - TRANG BONUS ĐẶC BIỆT MINH & BẢY */}
        <PageContainer
          pageNumber={23}
          side="right"
          headerTitle="OOP!? SPECIAL BONUS FOR MINH & BAY"
          chapterBadge="SPECIAL BONUS PAGE"
        >
          <Spread11Right />
        </PageContainer>

        {/* Page 24 (Index 23): Back Cover - Bìa Sau Cuốn Sách */}
        <PageContainer pageNumber={24} isCover={true} side="left">
          <CoverBack />
        </PageContainer>
      </FlipBookStage>
    </div>
  );
}
