export interface EventItem {
  id: string;
  title: string;
  description: string;
  image: string;
  category: string;
  location: string;
  date: string;
  dateIso: string; // ISO-8601: "YYYY-MM-DD"
  time?: string;
  address?: string;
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

export const eventsListData: EventItem[] = [
  {
    id: "bong-ma-nha-hat-2024",
    title: 'Vở kịch "Bóng Ma Nhà Hát" phiên bản Việt',
    description:
      "Tuyệt tác kinh điển thế giới được tái hiện với phong cách nghệ thuật đương đại đầy lôi cuốn.",
    image:
      "https://images.unsplash.com/photo-1516307365426-bea591f05011?auto=format&fit=crop&w=800",
    category: "Sân khấu",
    date: "24 - 26 Tháng 10, 2024",
    dateIso: "2024-10-24",
    location: "Nhà Hát Lớn Hà Nội",
    price: "Từ 500.000đ",
    href: "/events/bong-ma-nha-hat-2024",
  },
  {
    id: "web3-blockchain-summit-2024",
    title: "Hội thảo Công nghệ Web 3.0 & Blockchain 2024",
    description:
      "Nắm bắt xu hướng công nghệ tương lai cùng các diễn giả hàng đầu từ Thung lũng Silicon.",
    image:
      "https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=2070&auto=format&fit=crop",
    category: "Công nghệ",
    date: "15 Tháng 11, 2024",
    dateIso: "2024-11-15",
    location: "Trung tâm Hội nghị QG",
    price: "Từ 200.000đ",
    href: "/events/web3-blockchain-summit-2024",
  },
  {
    id: "trien-lam-soi-manh-2024",
    title: 'Triển lãm Tranh Lụa Đương Đại "Sợi Mảnh"',
    description:
      "Khám phá vẻ đẹp tinh tế của lụa truyền thống qua góc nhìn nghệ thuật đương đại.",
    image:
      "https://images.unsplash.com/photo-1536924940846-227afb31e2a5?auto=format&fit=crop&w=800",
    category: "Triển lãm",
    date: "01 - 10 Tháng 12, 2024",
    dateIso: "2024-12-01",
    location: "Bảo tàng Mỹ thuật HCM",
    price: "Miễn phí",
    href: "/events/trien-lam-soi-manh-2024",
  },
  {
    id: "vietnam-open-badminton-2024",
    title: "Giải Đấu Cầu Lông Quốc Tế Vietnam Open",
    description:
      "Trận so tài đỉnh cao của các tay vợt cầu lông xuất sắc nhất thế giới.",
    image:
      "https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?auto=format&fit=crop&w=800",
    category: "Thể thao",
    date: "20 - 25 Tháng 09, 2024",
    dateIso: "2024-09-20",
    location: "Nhà thi đấu Nguyễn Du",
    price: "Từ 150.000đ",
    href: "/events/vietnam-open-badminton-2024",
  },
  {
    id: "coffee-specialty-workshop",
    title: "Workshop: Nghệ Thuật Pha Chế Cà Phê Specialty",
    description:
      "Trải nghiệm tự tay pha chế và thưởng thức những ly cà phê đặc sản chuẩn vị.",
    image:
      "https://images.unsplash.com/photo-1497935586351-b67a49e012bf?q=80&w=2071&auto=format&fit=crop",
    category: "Workshop",
    date: "05 Tháng 10, 2024",
    dateIso: "2024-10-05",
    location: "The Coffee Studio",
    price: "300.000đ",
    href: "/events/coffee-specialty-workshop",
  },
  {
    id: "liveshow-mua-thu-cho-em",
    title: 'Liveshow "Mùa Thu Cho Em" - Kỷ Niệm 20 Năm',
    description:
      "Đêm nhạc trữ tình sâu lắng với những tình khúc bất hủ đi cùng năm tháng.",
    image:
      "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?q=80&w=2070&auto=format&fit=crop",
    category: "Âm nhạc",
    date: "20 Tháng 11, 2024",
    dateIso: "2024-11-20",
    location: "Cung Văn hóa Hữu nghị",
    price: "Từ 1.000.000đ",
    href: "/events/liveshow-mua-thu-cho-em",
  },
];

export function getEventById(id: string): EventItem | undefined {
  const allEvents = [...featuredCarouselEvents, ...eventsListData];
  return allEvents.find((event) => event.id === id);
}

export function getRelatedEvents(
  currentEventId: string,
  limit = 3,
): EventItem[] {
  const allEvents = [...featuredCarouselEvents, ...eventsListData];
  const current = allEvents.find((e) => e.id === currentEventId);

  // 1. Ưu tiên các sự kiện cùng thể loại (trừ sự kiện hiện tại)
  const sameCategory = allEvents.filter(
    (e) => e.id !== currentEventId && e.category === current?.category,
  );

  // 2. Các sự kiện khác thể loại làm phương án bù đắp
  const otherEvents = allEvents.filter(
    (e) => e.id !== currentEventId && e.category !== current?.category,
  );

  return [...sameCategory, ...otherEvents].slice(0, limit);
}
