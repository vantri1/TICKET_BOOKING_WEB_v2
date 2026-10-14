export interface EventItem {
  id: string;
  title: string;
  description: string;
  image: string;
  category: string;
  location: string;
  date: string;
  dateIso: string; // ISO-8601: "YYYY-MM-DD"
  price?: string;
  href: string;
}

export const featuredCarouselEvents: EventItem[] = [
  {
    id: "monsoon-music-fest-2024",
    title:
      "Lễ hội Âm nhạc Quốc tế Gió Mùa 2024 - Bữa tiệc thị giác và thính giác",
    description:
      "Hơn 50 nghệ sĩ quốc tế và trong nước quy tụ tại sự kiện âm nhạc lớn nhất năm. Trải nghiệm không gian nghệ thuật đỉnh cao.",
    image:
      "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?auto=format&fit=crop&w=1200",
    category: "Âm nhạc",
    location: "Hồ Chí Minh",
    date: "24/12/2024",
    dateIso: "2024-12-24",
    price: "650.000đ",
    href: "/events/monsoon-music-fest-2024",
  },
  {
    id: "esports-championship-autumn",
    title: "Giải Đấu Thể Thao Điện Tử E-Sports Championship Mùa Thu",
    description:
      "Quy tụ các đội tuyển hàng đầu khu vực tranh tài cho chức vô địch với giải thưởng siêu khủng.",
    image:
      "https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=2070&auto=format&fit=crop",
    category: "Thể thao",
    location: "Hà Nội",
    date: "15/11/2024",
    dateIso: "2024-11-15",
    price: "300.000đ",
    href: "/events/esports-championship-autumn",
  },
  {
    id: "contemporary-art-exhibition",
    title: 'Triển Lãm Nghệ Thuật Đương Đại "Khoảng Lặng"',
    description:
      "Khám phá góc nhìn đa chiều về cuộc sống qua lăng kính của 10 nghệ sĩ trẻ tài năng nhất.",
    image:
      "https://images.unsplash.com/photo-1531058020387-3be344556be6?auto=format&fit=crop&w=1200",
    category: "Triển lãm",
    location: "Đà Nẵng",
    date: "20/10/2024",
    dateIso: "2024-10-20",
    price: "150.000đ",
    href: "/events/contemporary-art-exhibition",
  },
];

export const eventCategories = [
  { label: "Tất cả", value: "all" },
  { label: "Âm nhạc", value: "am-nhac" },
  { label: "Thể thao", value: "the-thao" },
  { label: "Hội thảo", value: "hoi-thao" },
  { label: "Sân khấu", value: "san-khau" },
  { label: "Triển lãm", value: "trien-lam" },
];

export const sortOptions = [
  { label: "Sắp diễn ra", value: "upcoming" },
  { label: "Mới nhất", value: "newest" },
  { label: "Giá: Thấp đến Cao", value: "price-asc" },
  { label: "Giá: Cao đến Thấp", value: "price-desc" },
];

export const dateFilterOptions = [
  { label: "Tất cả thời gian", value: "all" },
  { label: "Hôm nay", value: "today" },
  { label: "Tuần này", value: "this-week" },
  { label: "Tháng này", value: "this-month" },
];
