import React from "react";
import { Satellite, BrainCircuit, Globe, Sparkles } from "lucide-react";

export const Spread10Right: React.FC = () => {
  return (
    <div className="flex flex-col justify-between h-full space-y-2">
      {/* Chapter Title Badge */}
      <div>
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-sage-light text-deep-forest border border-sage-accent/30">
            SPREAD 10 · CHAPTER 10
          </span>
          <span className="text-[10px] font-sans uppercase tracking-wider text-primary-slate font-medium">
            TẦM NHÌN TƯƠNG LAI
          </span>
        </div>
        <div className="flex items-center justify-between mt-1">
          <h3 className="font-serif font-bold text-base text-deep-forest leading-tight">
            Future Horizons: Công Nghệ Dữ Liệu Tương Lai
          </h3>
          <span className="text-[9px] font-mono text-primary-slate bg-slate-light px-2 py-0.5 rounded-md border border-slate-border font-medium">
            AgriTech 4.0
          </span>
        </div>
        <p className="font-sans text-xs text-primary-slate leading-relaxed mt-0.5">
          Các hướng mở rộng nghiên cứu đột phá nhằm nâng cấp hệ thống dự báo lên tầm vóc thời gian thực toàn diện.
        </p>
      </div>

      {/* 3 Future Direction Cards - Crisp White Academic Cards */}
      <div className="space-y-2 flex-1 flex flex-col justify-center">
        {/* Direction 1: Remote Sensing */}
        <div className="p-3 rounded-xl bg-white border border-slate-border space-y-1 shadow-card-subtle">
          <div className="flex items-center gap-2 text-deep-forest">
            <Satellite className="w-4 h-4 shrink-0 text-deep-forest" />
            <span className="font-serif font-bold text-xs uppercase tracking-wide">
              1. Viễn Thám Vệ Tinh &amp; Chỉ Số Khí Hậu El-Nino
            </span>
          </div>
          <p className="text-[11px] font-sans text-teal-slate leading-relaxed">
            Tích hợp ảnh viễn thám độ ẩm đất Sentinel-2 và chỉ số dao động nhiệt El-Nino / La-Nina (ENSO) thời gian thực từ NOAA để dự báo rủi ro hạn hán trước 6 tháng.
          </p>
        </div>

        {/* Direction 2: Deep Learning */}
        <div className="p-3 rounded-xl bg-white border border-slate-border space-y-1 shadow-card-subtle">
          <div className="flex items-center gap-2 text-deep-forest">
            <BrainCircuit className="w-4 h-4 shrink-0 text-teal-slate" />
            <span className="font-serif font-bold text-xs uppercase tracking-wide">
              2. Temporal Fusion Transformer (TFT) &amp; LSTM
            </span>
          </div>
          <p className="text-[11px] font-sans text-teal-slate leading-relaxed">
            Nâng cấp mô hình chuỗi thời gian từ bước tháng sang bước ngày (Daily Frequency) bằng kiến trúc Attention Deep Learning, tự động trích xuất chu kỳ mùa màng phi tuyến phức tạp.
          </p>
        </div>

        {/* Direction 3: Mobile AgriTech Platform */}
        <div className="p-3 rounded-xl bg-white border border-slate-border space-y-1 shadow-card-subtle">
          <div className="flex items-center gap-2 text-deep-forest">
            <Globe className="w-4 h-4 shrink-0 text-sage-accent" />
            <span className="font-serif font-bold text-xs uppercase tracking-wide">
              3. Nền Tảng Cảnh Báo Sớm Trực Tiếp Cho Nông Hộ
            </span>
          </div>
          <p className="text-[11px] font-sans text-teal-slate leading-relaxed">
            Đóng gói mô hình thành ứng dụng di động nhẹ, gửi thông báo đẩy SMS/Zalo cảnh báo ngưỡng sàn London &gt; 3.665$ giúp nông dân ra quyết định bán giá cao ngay tại vườn rẫy.
          </p>
        </div>
      </div>

      {/* Bottom Summary Pill */}
      <div className="p-2 rounded-lg bg-white border border-slate-border flex items-center gap-2 text-[10px] font-sans shadow-card-subtle">
        <span className="text-primary-slate font-medium flex items-center gap-1.5 shrink-0 whitespace-nowrap">
          <Sparkles className="w-3.5 h-3.5 text-deep-forest shrink-0" />
          Kỳ vọng đồ án:
        </span>
        <span className="text-deep-forest font-serif font-bold tracking-wide leading-snug flex-1">
          KẾT NỐI KHOA HỌC DỮ LIỆU ĐẠI HỌC SÀI GÒN VỚI THỰC ĐỊA NÔNG NGHIỆP TÂY NGUYÊN
        </span>
      </div>
    </div>
  );
};

export default Spread10Right;
