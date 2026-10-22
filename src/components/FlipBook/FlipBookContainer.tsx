"use client";

import React, { useRef, useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { BookEngineRef } from "./BookEngine";
import { PageContainer } from "./PageContainer";
import { Toolbar } from "./Toolbar";
import { Sparkles, TrendingUp, Cpu, Compass, BookOpen } from "lucide-react";

// Dynamic import with ssr: false to prevent canvas/DOM errors during Next.js SSR
const DynamicBookEngine = dynamic(() => import("./BookEngine"), {
  ssr: false,
  loading: () => (
    <div className="flex flex-col items-center justify-center w-[1080px] h-[720px] bg-espresso-surface/80 rounded-2xl border border-espresso-border text-gold-primary gap-4">
      <div className="w-10 h-10 border-4 border-gold-primary border-t-transparent rounded-full animate-spin" />
      <span className="font-mono text-sm tracking-wider">
        ĐANG KHỞI TẠO FLIPBOOK ENGINE (ESPRESSO LUMINA)...
      </span>
    </div>
  ),
});

export const FlipBookContainer: React.FC = () => {
  const bookRef = useRef<BookEngineRef>(null);
  const [currentPage, setCurrentPage] = useState<number>(0);
  const totalPages = 4; // 4 dummy pages for Step 1 self-test verification

  const handleNextPage = () => {
    bookRef.current?.flipNext();
  };

  const handlePrevPage = () => {
    bookRef.current?.flipPrev();
  };

  const handleFirstPage = () => {
    bookRef.current?.flip(0);
  };

  const handleLastPage = () => {
    bookRef.current?.flip(totalPages - 1);
  };

  const handleJumpToPage = (targetPageIndex: number) => {
    bookRef.current?.flip(targetPageIndex);
  };

  const handlePageChange = (pageIndex: number) => {
    setCurrentPage(pageIndex);
  };

  return (
    <div className="relative w-screen h-screen overflow-hidden bg-espresso-dark flex flex-col items-center justify-center">
      {/* Ambient Radial Background & Plantation Panorama Backdrop */}
      <div className="absolute inset-0 bg-radial-nebula opacity-90 pointer-events-none" />
      <div className="absolute inset-0 opacity-15 mix-blend-luminosity pointer-events-none">
        <Image
          src="/images/bg_coffee_plantation_panorama.png"
          alt="Coffee Plantation Panorama"
          fill
          className="object-cover"
          priority
        />
      </div>

      {/* Subtle Glowing Center Halo */}
      <div className="absolute w-[800px] h-[500px] rounded-full bg-gold-primary/5 blur-[120px] pointer-events-none" />

      {/* Top Header Badge */}
      <header className="absolute top-4 left-6 z-30 flex items-center gap-3">
        <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-espresso-surface/80 border border-gold-primary/25 backdrop-blur-md">
          <span className="w-2 h-2 rounded-full bg-emerald-clean animate-pulse" />
          <span className="font-mono text-xs font-bold text-gold-primary tracking-wider">
            DATA DIARY · KDD 2026
          </span>
          <span className="text-[10px] text-cream-muted/60 font-mono hidden sm:inline">
            | SGU CSAIL
          </span>
        </div>
      </header>

      {/* Central Book Reader Stage */}
      <main className="relative z-20 flex items-center justify-center w-full max-h-[88vh] px-4">
        <DynamicBookEngine
          ref={bookRef}
          onPageChange={handlePageChange}
          initialPage={0}
        >
          {/* ================= DUMMY PAGE 1: FRONT COVER ================= */}
          <PageContainer pageNumber={1} isCover={true} side="right">
            <div className="relative w-full h-full flex flex-col justify-between p-8 rounded-lg bg-gradient-to-br from-[#2a1b12] to-[#1c1109] border-2 border-gold-primary/30 shadow-2xl">
              {/* Gold Ornamental Corner Accents */}
              <div className="absolute top-3 left-3 w-6 h-6 border-t-2 border-l-2 border-gold-primary/50" />
              <div className="absolute top-3 right-3 w-6 h-6 border-t-2 border-r-2 border-gold-primary/50" />
              <div className="absolute bottom-3 left-3 w-6 h-6 border-b-2 border-l-2 border-gold-primary/50" />
              <div className="absolute bottom-3 right-3 w-6 h-6 border-b-2 border-r-2 border-gold-primary/50" />

              {/* Cover Top Badges */}
              <div className="space-y-2 text-center pt-4">
                <span className="inline-block px-3 py-1 rounded-full text-[10px] font-mono tracking-widest uppercase bg-gold-primary/10 text-gold-primary border border-gold-primary/30">
                  CHUYÊN KHẢO KHÁM PHÁ TRI THỨC KDD · ĐH SÀI GÒN (SGU)
                </span>
                <p className="text-xs font-mono text-cream-muted">
                  BỘ MÔN CÔNG NGHỆ THÔNG TIN · KHOA CNTT
                </p>
              </div>

              {/* Cover Center Title */}
              <div className="my-auto text-center space-y-4">
                <div className="w-20 h-20 mx-auto rounded-2xl bg-espresso-container-high/80 border border-gold-primary/30 p-2 flex items-center justify-center shadow-gold-glow">
                  <Image
                    src="/images/cover_front_template.png"
                    alt="Cover Logo"
                    width={72}
                    height={72}
                    className="object-contain rounded-xl"
                  />
                </div>

                <div className="space-y-2">
                  <h1 className="font-sans font-extrabold text-2xl sm:text-3xl text-gold-gradient tracking-tight leading-tight">
                    DATA DIARY
                  </h1>
                  <h2 className="font-sans font-bold text-lg text-cream-text">
                    GIẢI MÃ CƠN SỐT GIÁ CÀ PHÊ
                  </h2>
                  <p className="font-mono text-xs text-cyan-neon tracking-widest font-semibold">
                    TÂY NGUYÊN (2014 - 2026)
                  </p>
                </div>

                {/* Key Metrics Pills */}
                <div className="grid grid-cols-3 gap-2 pt-2 max-w-sm mx-auto">
                  <div className="p-2 rounded-lg bg-black/40 border border-white/5">
                    <span className="block font-mono font-bold text-gold-primary text-sm">
                      153
                    </span>
                    <span className="text-[9px] font-mono text-cream-muted">
                      THÁNG DATA
                    </span>
                  </div>
                  <div className="p-2 rounded-lg bg-black/40 border border-white/5">
                    <span className="block font-mono font-bold text-emerald-clean text-sm">
                      92.53%
                    </span>
                    <span className="text-[9px] font-mono text-cream-muted">
                      OLS R²
                    </span>
                  </div>
                  <div className="p-2 rounded-lg bg-black/40 border border-white/5">
                    <span className="block font-mono font-bold text-cyan-neon text-sm">
                      6.39%
                    </span>
                    <span className="text-[9px] font-mono text-cream-muted">
                      TEST MAPE
                    </span>
                  </div>
                </div>
              </div>

              {/* Cover Bottom */}
              <div className="pt-4 border-t border-white/10 text-center space-y-2">
                <p className="font-mono text-[10px] text-cream-muted/70">
                  NHẤP VÀO GÓC HOẶC DÙNG THANH ĐIỀU KHIỂN ĐỂ LẬT TRANG ▶
                </p>
                <div className="flex items-center justify-center gap-2">
                  <span className="inline-block w-2 h-2 rounded-full bg-gold-primary animate-ping" />
                  <span className="font-mono text-[10px] font-bold text-gold-primary">
                    ESPRESSO LUMINA ENGINE · READY
                  </span>
                </div>
              </div>
            </div>
          </PageContainer>

          {/* ================= DUMMY PAGE 2: LEFT SPREAD ================= */}
          <PageContainer
            pageNumber={2}
            side="left"
            headerTitle="THE STORY & MARKET ANATOMY"
            chapterBadge="SPREAD 01 · CHAPTER 1"
          >
            <div className="flex flex-col justify-between h-full space-y-4">
              <div>
                <span className="text-[10px] font-mono font-bold px-2.5 py-1 rounded-md bg-gold-primary/10 text-gold-primary border border-gold-primary/20">
                  BỐI CẢNH ĐỒ ÁN
                </span>
                <h3 className="font-sans font-bold text-xl text-cream-text mt-2">
                  Cuộc Gặp Gỡ Định Mệnh Tại Buôn Hồ
                </h3>
                <p className="text-xs text-cream-muted mt-1 leading-relaxed">
                  Khi thuật toán KDD hội ngộ cùng kinh nghiệm canh tác 4 năm trên
                  đất đỏ bazan Tây Nguyên.
                </p>
              </div>

              {/* 2 Characters Cards */}
              <div className="grid grid-cols-2 gap-3">
                <div className="p-3.5 rounded-xl bg-espresso-container/70 border border-cyan-neon/30 space-y-2">
                  <div className="flex items-center gap-2 text-cyan-neon">
                    <Cpu className="w-4 h-4" />
                    <span className="font-mono font-bold text-xs">
                      Minh Coder
                    </span>
                  </div>
                  <p className="text-[11px] text-cream-muted leading-snug">
                    SV IT năm cuối SGU. Rẫy 3ha Cư M&apos;gar. Đối mặt mùa đông công
                    nghệ: Bỏ phố về quê làm Data Farmer?
                  </p>
                  <span className="inline-block text-[9px] font-mono text-cyan-neon/80 bg-cyan-neon/10 px-2 py-0.5 rounded">
                    Vũ khí: Python & KDD
                  </span>
                </div>

                <div className="p-3.5 rounded-xl bg-espresso-container/70 border border-gold-primary/30 space-y-2">
                  <div className="flex items-center gap-2 text-gold-primary">
                    <Compass className="w-4 h-4" />
                    <span className="font-mono font-bold text-xs">
                      Bảy Lực Điền
                    </span>
                  </div>
                  <p className="text-[11px] text-cream-muted leading-snug">
                    Nông dân 4 năm kinh nghiệm. Vừa trúng đỉnh giá 170k đ/kg: Mua
                    xe, xây biệt phủ hay tất tay vay nợ mua thêm đất?
                  </p>
                  <span className="inline-block text-[9px] font-mono text-gold-primary/80 bg-gold-primary/10 px-2 py-0.5 rounded">
                    Vũ khí: 4 năm thổ nhưỡng
                  </span>
                </div>
              </div>

              {/* Chart Preview */}
              <div className="relative flex-1 min-h-[160px] rounded-xl overflow-hidden border border-white/10 bg-black/40">
                <Image
                  src="/images/fig01_timeseries_overview.png"
                  alt="Overview Timeseries"
                  fill
                  className="object-contain p-2"
                />
              </div>

              <div className="p-2.5 rounded-lg bg-espresso-container-high/60 border border-white/5 flex items-center justify-between text-[11px] font-mono">
                <span className="text-cream-muted">
                  Chuỗi dữ liệu lịch sử:
                </span>
                <span className="text-gold-primary font-bold">
                  01/2014 — 09/2026 (153 Tháng)
                </span>
              </div>
            </div>
          </PageContainer>

          {/* ================= DUMMY PAGE 3: RIGHT SPREAD ================= */}
          <PageContainer
            pageNumber={3}
            side="right"
            headerTitle="THE ARCHITECTURE & KDD PIPELINE"
            chapterBadge="SPREAD 01 · CHAPTER 1"
          >
            <div className="flex flex-col justify-between h-full space-y-4">
              <div>
                <span className="text-[10px] font-mono font-bold px-2.5 py-1 rounded-md bg-emerald-clean/10 text-emerald-clean border border-emerald-clean/20">
                  KIẾN TRÚC MÔ HÌNH
                </span>
                <h3 className="font-sans font-bold text-xl text-cream-text mt-2">
                  Hồi Quy Đa Biến & Kinh Tế Lượng OLS
                </h3>
                <p className="text-xs text-cream-muted mt-1 leading-relaxed">
                  Phương trình dự báo thực nghiệm giải mã cơ chế truyền dẫn giá
                  quốc tế vào nội địa.
                </p>
              </div>

              {/* Golden Equation Card */}
              <div className="p-4 rounded-xl bg-espresso-container-high/90 border border-gold-primary/40 space-y-3 shadow-gold-glow">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-gold-primary font-bold flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5" />
                    THE GOLDEN EQUATION
                  </span>
                  <span className="px-2 py-0.5 rounded bg-gold-primary text-espresso-dark font-mono font-bold text-[10px]">
                    R² = 92.53%
                  </span>
                </div>
                <div className="p-2.5 rounded-lg bg-black/50 border border-gold-primary/20 text-center font-mono text-xs text-gold-light leading-relaxed">
                  Y = -1,671.32 + 0.8631·Lag1 + 4.0976·London + 61.3689·Oil
                </div>
                <div className="grid grid-cols-3 gap-2 text-center text-[10px] font-mono">
                  <div className="p-1.5 rounded bg-black/30">
                    <span className="block text-cream-muted">Adj R²</span>
                    <span className="font-bold text-cream-text">92.34%</span>
                  </div>
                  <div className="p-1.5 rounded bg-black/30">
                    <span className="block text-cream-muted">F-statistic</span>
                    <span className="font-bold text-cream-text">487.43</span>
                  </div>
                  <div className="p-1.5 rounded bg-black/30">
                    <span className="block text-cream-muted">p-value</span>
                    <span className="font-bold text-emerald-clean">&lt; 0.001</span>
                  </div>
                </div>
              </div>

              {/* Actual vs Fitted Preview */}
              <div className="relative flex-1 min-h-[160px] rounded-xl overflow-hidden border border-white/10 bg-black/40">
                <Image
                  src="/images/fig05_actual_vs_fitted.png"
                  alt="Actual vs Fitted"
                  fill
                  className="object-contain p-2"
                />
              </div>

              <div className="p-2.5 rounded-lg bg-espresso-container-high/60 border border-white/5 flex items-center justify-between text-[11px] font-mono">
                <span className="text-cream-muted">Kiểm định ngoài mẫu:</span>
                <span className="text-emerald-clean font-bold">
                  MAPE = 6.39% (Rất Xuất Sắc)
                </span>
              </div>
            </div>
          </PageContainer>

          {/* ================= DUMMY PAGE 4: BACK COVER ================= */}
          <PageContainer pageNumber={4} isCover={true} side="left">
            <div className="relative w-full h-full flex flex-col justify-between p-8 rounded-lg bg-gradient-to-br from-[#1c1109] to-[#2a1b12] border-2 border-gold-primary/30 shadow-2xl">
              {/* Gold Ornamental Corner Accents */}
              <div className="absolute top-3 left-3 w-6 h-6 border-t-2 border-l-2 border-gold-primary/50" />
              <div className="absolute top-3 right-3 w-6 h-6 border-t-2 border-r-2 border-gold-primary/50" />
              <div className="absolute bottom-3 left-3 w-6 h-6 border-b-2 border-l-2 border-gold-primary/50" />
              <div className="absolute bottom-3 right-3 w-6 h-6 border-b-2 border-r-2 border-gold-primary/50" />

              <div className="space-y-2 text-center pt-4">
                <span className="inline-block px-3 py-1 rounded-full text-[10px] font-mono tracking-widest uppercase bg-gold-primary/10 text-gold-primary border border-gold-primary/30">
                  KHOA CÔNG NGHỆ THÔNG TIN · ĐH SÀI GÒN
                </span>
              </div>

              <div className="my-auto text-center space-y-4">
                <div className="w-16 h-16 mx-auto rounded-full bg-gold-primary/10 border border-gold-primary/30 flex items-center justify-center text-gold-primary">
                  <BookOpen className="w-8 h-8" />
                </div>
                <h3 className="font-sans font-bold text-xl text-gold-gradient">
                  THANKS FOR READING
                </h3>
                <p className="text-xs font-body text-cream-muted max-w-xs mx-auto leading-relaxed">
                  &ldquo;Dữ liệu không chỉ dự báo giá, dữ liệu định hình lại sinh kế
                  và tương lai nông sản Việt Nam.&rdquo;
                </p>

                <div className="p-3 rounded-xl bg-black/40 border border-white/5 max-w-xs mx-auto text-center font-mono text-[11px] text-cream-muted space-y-1">
                  <p className="text-gold-primary font-bold">
                    BƯỚC 1 HOÀN THÀNH XUẤT SẮC
                  </p>
                  <p>FlipBook Engine 3D & Toolbar đã hoạt động trơn tru.</p>
                </div>
              </div>

              <div className="pt-4 border-t border-white/10 text-center space-y-1 font-mono text-[10px] text-cream-muted/60">
                <p>© 2026 SGU DATA SCIENCE RESEARCH GROUP</p>
                <p>ESPRESSO LUMINA DESIGN SYSTEM</p>
              </div>
            </div>
          </PageContainer>
        </DynamicBookEngine>
      </main>

      {/* Navigation Toolbar */}
      <Toolbar
        currentPage={currentPage}
        totalPages={totalPages}
        onFirstPage={handleFirstPage}
        onPrevPage={handlePrevPage}
        onNextPage={handleNextPage}
        onLastPage={handleLastPage}
        onJumpToPage={handleJumpToPage}
      />
    </div>
  );
};

export default FlipBookContainer;
