export interface SpreadMetadata {
  id: number;
  spreadNumber: number;
  pages: string;
  targetPage: number;
  title: string;
  subtitle: string;
  tag: string;
}

export const SPREADS_CATALOG: SpreadMetadata[] = [
  {
    id: 1,
    spreadNumber: 1,
    pages: "01 - 02",
    targetPage: 0,
    title: "THE COVER & THE PAIN",
    subtitle: "Khởi đầu ngã rẽ Buôn Hồ & Cơn địa chấn 170.000 đ/kg",
    tag: "STORY & CONTEXT",
  },
  {
    id: 2,
    spreadNumber: 2,
    pages: "03 - 04",
    targetPage: 2,
    title: "THE ARCHITECTURE",
    subtitle: "KDD Pipeline 7 Bước Chuẩn DA-SGU & Giải Phẫu 153 Tháng",
    tag: "FRAMEWORK",
  },
  {
    id: 3,
    spreadNumber: 3,
    pages: "05 - 06",
    targetPage: 4,
    title: "CLEANING & DISCOVERY",
    subtitle: "The 3-Sigma Dilemma (Z = 2.91) & Ma Trận Tương Quan Pearson",
    tag: "PREPROCESSING",
  },
  {
    id: 4,
    spreadNumber: 4,
    pages: "07 - 08",
    targetPage: 6,
    title: "THE ENGINE: OLS",
    subtitle: "Backward Elimination & Phương Trình Hồi Quy Vàng (R² = 92.53%)",
    tag: "CORE MODEL",
  },
  {
    id: 5,
    spreadNumber: 5,
    pages: "09 - 10",
    targetPage: 8,
    title: "DIAGNOSTICS & THE CURE",
    subtitle: "4 Giả Định Kinh Tế Lượng & Khiên Bảo Vệ Chuẩn Vững HC3",
    tag: "DIAGNOSTICS",
  },
  {
    id: 6,
    spreadNumber: 6,
    pages: "11 - 12",
    targetPage: 10,
    title: "THE BENCHMARK BATTLE",
    subtitle: "Đa Thức Phi Tuyến Dầu Thô & Bẫy Ngoại Suy (Extrapolation Failure)",
    tag: "BENCHMARK",
  },
  {
    id: 7,
    spreadNumber: 7,
    pages: "13 - 14",
    targetPage: 12,
    title: "THE FORECAST",
    subtitle: "31 Tháng Kiểm Thử Ngoài Mẫu (MAPE 6.39%) & 3 Kịch Bản Tương Lai",
    tag: "PREDICTION",
  },
  {
    id: 8,
    spreadNumber: 8,
    pages: "15 - 16",
    targetPage: 14,
    title: "DISCOVER THE UNSEEN",
    subtitle: "Gom Cụm K-Means (K = 3) & Hồ Sơ 3 Trạng Thái Siêu Chu Kỳ",
    tag: "DATA MINING",
  },
  {
    id: 9,
    spreadNumber: 9,
    pages: "17 - 18",
    targetPage: 16,
    title: "RULES OF THE GAME",
    subtitle: "Cây Quyết Định CART (97.39%) & 5 Luật Kinh Doanh Cà Phê",
    tag: "DECISION TREE",
  },
  {
    id: 10,
    spreadNumber: 10,
    pages: "19 - 20",
    targetPage: 18,
    title: "THE ENDGAME",
    subtitle: "Khuyến Nghị Sinh Kế Nông Dân, Doanh Nghiệp & Hướng Phát Triển AI",
    tag: "RECOMMENDATION",
  },
  {
    id: 11,
    spreadNumber: 11,
    pages: "21 - 22",
    targetPage: 20,
    title: "THE BACK COVER",
    subtitle: "Lời Tri Ân Bộ Môn CNTT - SGU & Thông Tin Đồ Án",
    tag: "EPILOGUE",
  },
];

export const PROJECT_INFO = {
  title: "Data Diary: Giải Mã Cơn Sốt Giá Cà Phê Tây Nguyên (2014 - 2026)",
  faculty: "Khoa Công Nghệ Thông Tin · Đại học Sài Gòn (SGU)",
  lab: "DA-SGU KDD LAB",
  mentor: "TS. Phan Thành Huấn",
  authors: "M. H. Minh & N. H. Nam",
  totalMonths: 153,
  olsR2: "92.53%",
  testMape: "6.39%",
};
