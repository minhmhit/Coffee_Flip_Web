import React from "react";
import Image from "next/image";
import { CheckCircle2, AlertTriangle, ShieldCheck } from "lucide-react";

export const Spread05Left: React.FC = () => {
  return (
    <div className="flex flex-col justify-between h-full space-y-2">
      {/* Chapter Title Badge */}
      <div>
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-sage-light text-deep-forest border border-sage-accent/30">
            SPREAD 05 · CHAPTER 5
          </span>
          <span className="text-[10px] font-sans uppercase tracking-wider text-primary-slate font-medium">
            KHÁM BỆNH KINH TẾ LƯỢNG
          </span>
        </div>
        <h3 className="font-serif font-bold text-lg text-deep-forest mt-1.5 leading-snug">
          The 4 Guardrails: 4 Trụ Cột Gauss-Markov
        </h3>
        <p className="font-sans text-xs text-primary-slate italic leading-relaxed mt-0.5">
          Kiểm định nghiêm ngặt 4 giả định cốt lõi của OLS cổ điển để đảm bảo tính không chệch và hiệu quả tối ưu (BLUE).
        </p>
      </div>

      {/* 4 Guardrails 2x2 Grid - Academic Surface Cards */}
      <div className="grid grid-cols-2 gap-2 text-xs">
        {/* Guardrail 1: Linearity */}
        <div className="p-2.5 rounded-xl bg-white border border-slate-border shadow-card-subtle flex items-center justify-between">
          <div>
            <span className="text-[9px] font-sans font-medium text-primary-slate block uppercase tracking-wide">
              1. Tuyến tính (Linearity)
            </span>
            <span className="font-mono font-bold text-xs text-deep-forest block tabular-nums mt-0.5">
              F = 487.43 (p &lt; 0.001)
            </span>
          </div>
          <span className="px-2 py-0.5 rounded-full bg-sage-light text-deep-forest font-mono text-[9px] font-bold flex items-center gap-1 border border-sage-accent/30 uppercase tracking-wider">
            <CheckCircle2 className="w-2.5 h-2.5 text-sage-accent" />
            PASS
          </span>
        </div>

        {/* Guardrail 2: Normality */}
        <div className="p-2.5 rounded-xl bg-white border border-slate-border shadow-card-subtle flex items-center justify-between">
          <div>
            <span className="text-[9px] font-sans font-medium text-primary-slate block uppercase tracking-wide">
              2. Phần dư chuẩn (Normality)
            </span>
            <span className="font-mono font-bold text-xs text-deep-forest block tabular-nums mt-0.5">
              Shapiro-Wilk p = 0.5096
            </span>
          </div>
          <span className="px-2 py-0.5 rounded-full bg-sage-light text-deep-forest font-mono text-[9px] font-bold flex items-center gap-1 border border-sage-accent/30 uppercase tracking-wider">
            <CheckCircle2 className="w-2.5 h-2.5 text-sage-accent" />
            PASS
          </span>
        </div>

        {/* Guardrail 3: Multicollinearity */}
        <div className="p-2.5 rounded-xl bg-white border border-slate-border shadow-card-subtle flex items-center justify-between">
          <div>
            <span className="text-[9px] font-sans font-medium text-primary-slate block uppercase tracking-wide">
              3. Đa cộng tuyến (Multicollin)
            </span>
            <span className="font-mono font-bold text-xs text-deep-forest block tabular-nums mt-0.5">
              VIF max = 3.96 &lt;&lt; 10
            </span>
          </div>
          <span className="px-2 py-0.5 rounded-full bg-sage-light text-deep-forest font-mono text-[9px] font-bold flex items-center gap-1 border border-sage-accent/30 uppercase tracking-wider">
            <CheckCircle2 className="w-2.5 h-2.5 text-sage-accent" />
            PASS
          </span>
        </div>

        {/* Guardrail 4: Heteroscedasticity */}
        <div className="p-2.5 rounded-xl bg-white border border-slate-border shadow-card-subtle flex items-center justify-between">
          <div>
            <span className="text-[9px] font-sans font-medium text-alert-rose block uppercase tracking-wide">
              4. Phương sai thay đổi
            </span>
            <span className="font-mono font-bold text-xs text-alert-rose block tabular-nums mt-0.5">
              Breusch-Pagan p &lt; 0.001
            </span>
          </div>
          <span className="px-2 py-0.5 rounded-full bg-rose-light text-alert-rose font-mono text-[9px] font-bold flex items-center gap-1 border border-alert-rose/30 uppercase tracking-wider">
            <AlertTriangle className="w-2.5 h-2.5 text-alert-rose" />
            VIOLATED
          </span>
        </div>
      </div>

      {/* 3 Diagnostic Figures Grid */}
      <div className="grid grid-cols-3 gap-2 w-full my-auto">
        {/* Figure 1: Histogram & KDE Normality */}
        <div className="relative w-full h-[255px] rounded-xl overflow-hidden border border-slate-border bg-white shadow-card-subtle flex flex-col justify-between p-1.5">
          <span className="text-[9px] font-sans font-bold text-deep-forest text-center block">
            Histogram &amp; Gauss KDE
          </span>
          <div className="relative w-full h-[225px]">
            <Image
              src="/images/fig06_sub01_histogram&kde.png"
              alt="Histogram và đường cong mật độ KDE của phần dư OLS"
              fill
              className="object-contain"
              priority
            />
          </div>
        </div>

        {/* Figure 2: Q-Q Plot Normality */}
        <div className="relative w-full h-[255px] rounded-xl overflow-hidden border border-slate-border bg-white shadow-card-subtle flex flex-col justify-between p-1.5">
          <span className="text-[9px] font-sans font-bold text-deep-forest text-center block">
            Normal Q-Q Plot
          </span>
          <div className="relative w-full h-[225px]">
            <Image
              src="/images/fig06_sub02_q_q_plot.png"
              alt="Biểu đồ Q-Q Plot kiểm định phân phối chuẩn phần dư"
              fill
              className="object-contain"
              priority
            />
          </div>
        </div>

        {/* Figure 3: VIF Multicollinearity */}
        <div className="relative w-full h-[255px] rounded-xl overflow-hidden border border-slate-border bg-white shadow-card-subtle flex flex-col justify-between p-1.5">
          <span className="text-[9px] font-sans font-bold text-deep-forest text-center block">
            Hệ Số VIF &lt; 5.0
          </span>
          <div className="relative w-full h-[225px]">
            <Image
              src="/images/fig07_vif_multicollinearity.png"
              alt="Hệ số phóng đại phương sai VIF kiểm tra đa cộng tuyến"
              fill
              className="object-contain"
              priority
            />
          </div>
        </div>
      </div>

      {/* Bottom Summary Pill */}
      <div className="p-2.5 rounded-lg bg-ivory-surface border border-slate-border flex items-center gap-2 text-[10px] font-sans shadow-card-subtle">
        <span className="text-primary-slate flex items-center gap-1.5 font-medium shrink-0 whitespace-nowrap">
          <ShieldCheck className="w-3.5 h-3.5 text-sage-accent shrink-0" />
          Kết luận chẩn đoán:
        </span>
        <span className="text-deep-forest font-serif font-bold uppercase tracking-wide leading-snug flex-1">
          3 PASS · 1 VI PHẠM DO CÚ SỐC 2024–2026 · ĐÃ CHỮA BỆNH BẰNG WHITE HC3
        </span>
      </div>
    </div>
  );
};

export default Spread05Left;
