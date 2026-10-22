import React from "react";
import { Satellite, BrainCircuit, Globe, Sparkles } from "lucide-react";

export const Spread10Right: React.FC = () => {
  return (
    <div className="flex flex-col justify-between h-full space-y-2">
      {/* Chapter Title Badge */}
      <div>
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-amber-400/15 text-amber-300 border border-amber-400/30">
            SPREAD 10 · CHAPTER 10
          </span>
          <span className="text-[10px] font-mono text-[#d3c5ac]">
            TẦM NHÌN TƯƠNG LAI
          </span>
        </div>
        <div className="flex items-center justify-between mt-1">
          <h3 className="font-sans font-bold text-base text-[#f3ded4] leading-tight">
            Future Horizons: Công Nghệ Dữ Liệu Tương Lai
          </h3>
          <span className="text-[9px] font-mono text-[#4cd7f6] bg-[#4cd7f6]/10 px-2 py-0.5 rounded border border-[#4cd7f6]/20 font-bold">
            AgriTech 4.0
          </span>
        </div>
        <p className="text-xs text-[#d3c5ac] leading-relaxed mt-1">
          Các hướng mở rộng nghiên cứu đột phá nhằm nâng cấp hệ thống dự báo lên tầm vóc thời gian thực toàn diện.
        </p>
      </div>

      {/* 3 Future Direction Cards */}
      <div className="space-y-2 flex-1 flex flex-col justify-center">
        {/* Direction 1: Remote Sensing */}
        <div className="p-3 rounded-xl bg-[#281d17]/90 border border-[#4cd7f6]/35 space-y-1 shadow-sm">
          <div className="flex items-center gap-2 text-[#4cd7f6]">
            <Satellite className="w-4 h-4 shrink-0 text-[#4cd7f6]" />
            <span className="font-mono font-bold text-xs uppercase tracking-wide">
              1. Viễn Thám Vệ Tinh &amp; Chỉ Số Khí Hậu El-Nino
            </span>
          </div>
          <p className="text-[10px] font-mono text-[#d3c5ac] leading-relaxed">
            Tích hợp ảnh viễn thám độ ẩm đất Sentinel-2 và chỉ số dao động nhiệt El-Nino / La-Nina (ENSO) thời gian thực từ NOAA để dự báo rủi ro hạn hán trước 6 tháng.
          </p>
        </div>

        {/* Direction 2: Deep Learning */}
        <div className="p-3 rounded-xl bg-[#281d17]/90 border border-purple-500/35 space-y-1 shadow-sm">
          <div className="flex items-center gap-2 text-purple-300">
            <BrainCircuit className="w-4 h-4 shrink-0 text-purple-400" />
            <span className="font-mono font-bold text-xs uppercase tracking-wide">
              2. Temporal Fusion Transformer (TFT) &amp; LSTM
            </span>
          </div>
          <p className="text-[10px] font-mono text-[#d3c5ac] leading-relaxed">
            Nâng cấp mô hình chuỗi thời gian từ bước tháng sang bước ngày (Daily Frequency) bằng kiến trúc Attention Deep Learning, tự động trích xuất chu kỳ mùa màng phi tuyến phức tạp.
          </p>
        </div>

        {/* Direction 3: Mobile AgriTech Platform */}
        <div className="p-3 rounded-xl bg-[#281d17]/90 border border-amber-400/35 space-y-1 shadow-sm">
          <div className="flex items-center gap-2 text-amber-300">
            <Globe className="w-4 h-4 shrink-0 text-amber-400" />
            <span className="font-mono font-bold text-xs uppercase tracking-wide">
              3. Nền Tảng Cảnh Báo Sớm Trực Tiếp Cho Nông Hộ
            </span>
          </div>
          <p className="text-[10px] font-mono text-[#d3c5ac] leading-relaxed">
            Đóng gói mô hình thành ứng dụng di động nhẹ, gửi thông báo đẩy SMS/Zalo cảnh báo ngưỡng sàn London &gt; 3.665$ giúp nông dân ra quyết định bán giá cao ngay tại vườn rẫy.
          </p>
        </div>
      </div>

      {/* Bottom Summary Pill */}
      <div className="p-1.5 rounded-lg bg-[#332721]/90 border border-white/10 flex items-center justify-between text-[9.5px] font-mono">
        <span className="text-[#d3c5ac] flex items-center gap-1">
          <Sparkles className="w-3.5 h-3.5 text-amber-400" />
          Kỳ vọng đồ án:
        </span>
        <span className="text-amber-300 font-bold truncate">
          KẾT NỐI KHOA HỌC DỮ LIỆU ĐẠI HỌC SÀI GÒN VỚI THỰC ĐỊA NÔNG NGHIỆP TÂY NGUYÊN
        </span>
      </div>
    </div>
  );
};

export default Spread10Right;
