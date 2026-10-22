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
    targetPage: 1,
    title: "THE COVER & THE PAIN",
    subtitle: "Khởi đầu ngã rẽ Buôn Hồ & Cơn địa chấn 170.000 đ/kg",
    tag: "STORY & CONTEXT",
  },
  {
    id: 2,
    spreadNumber: 2,
    pages: "03 - 04",
    targetPage: 3,
    title: "THE ARCHITECTURE",
    subtitle: "KDD Pipeline 7 Bước Chuẩn DA-SGU & Giải Phẫu 153 Tháng",
    tag: "FRAMEWORK",
  },
  {
    id: 3,
    spreadNumber: 3,
    pages: "05 - 06",
    targetPage: 5,
    title: "CLEANING & DISCOVERY",
    subtitle: "The 3-Sigma Dilemma (Z = 2.91) & Ma Trận Tương Quan Pearson",
    tag: "PREPROCESSING",
  },
  {
    id: 4,
    spreadNumber: 4,
    pages: "07 - 08",
    targetPage: 7,
    title: "THE ENGINE: OLS",
    subtitle: "Backward Elimination & Phương Trình Hồi Quy Vàng (R² = 92.53%)",
    tag: "CORE MODEL",
  },
  {
    id: 5,
    spreadNumber: 5,
    pages: "09 - 10",
    targetPage: 9,
    title: "DIAGNOSTICS & THE CURE",
    subtitle: "4 Giả Định Kinh Tế Lượng & Khiên Bảo Vệ Chuẩn Vững HC3",
    tag: "DIAGNOSTICS",
  },
  {
    id: 6,
    spreadNumber: 6,
    pages: "11 - 12",
    targetPage: 11,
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
