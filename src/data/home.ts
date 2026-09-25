import {
  Mic,
  PartyPopper,
  Drama,
  CalendarDays,
  Heart,
  Gamepad2,
  Briefcase,
  Utensils,
  type LucideIcon,
  Ticket,
  ShieldCheck,
  Zap,
  Headphones,
} from "lucide-react";
import { siteConfig } from "./site";

// Tách static content ra file riêng — sau này dễ thay bằng CMS/API
export const heroContent = {
  title: "Tìm kiếm sự kiện tuyệt vời đang diễn ra tại",
  highlight: "thành phố",
  titleEnd: "của bạn.",
  description: `Khám phá các buổi hòa nhạc, hội thảo, thể thao và sân khấu hấp dẫn nhất. Đặt vé ngay hôm nay với ${siteConfig.name}.`,
  searchPlaceholder: "Tìm sự kiện...",
  locationPlaceholder: "Thành phố",
  image:
    "https://lh3.googleusercontent.com/aida-public/AB6AXuCcLeubOmnPXu0sBzoAeHZUVl-Yx1vvGuramotYWXdsMr4ZUfStD71f4Qs23H1jCI5RL3KWXZDACPcSAZaW0HUubcRDW7_4u2ObwhzsM_mp_HwHAu6-Z1iq1Tt0I9oNSl8Ny1ttvJkmnyT7-CRPZ-0EhJXfP9lI3Tw80cFKejlUuPY91Le2DRyhuuZuBkvQp3fp_jiL9anP6qnQ7WZ3l7CF4IIV_6WuGvToG6MhRzQ8zVV9PPl1Ccf3",
  imageMask:
    "https://lh3.googleusercontent.com/aida-public/AB6AXuBGWOK9yt4douCkZruLLTLhyzcg7daijzgbZIJeW-7aAYpZUVWiVPqMynRnlG42ERor6U1hFvCWokKyvfVQxOKQeMSQ7lCF-rcwTOVJrDbKh2NplBEH5lZSHJYOpIzX-K1jYvUvFIS1HjqR01O954DBW1tMNQAVHLqPBOlQD7WvvvaL4NJsqddl_EVFa-cMVotvILWowiRJRxvmkQEpqkFPr2X_fY9o_XO0_W5BbTCxd0yDOWhN1Z3e",
};

export const cities = [
  { value: "TP. Hồ Chí Minh", label: "TP. Hồ Chí Minh" },
  { value: "Hà Nội", label: "Hà Nội" },
  { value: "Đà Nẵng", label: "Đà Nẵng" },
  { value: "Hải Phòng", label: "Hải Phòng" },
  { value: "Cần Thơ", label: "Cần Thơ" },
];

export const partnerLogos = [
  "Spotify",
  "LiveNation",
  "Ticketmaster",
  "AEG Presents",
];

export interface CategoryItem {
  name: string;
  icon: LucideIcon;
  href: string;
  color: string;
}

export const categories: CategoryItem[] = [
  {
    name: "Âm nhạc",
    icon: Mic,
    href: "/categories/am-nhac",
    color: "text-blue-500",
  },
  {
    name: "Tiệc tùng",
    icon: PartyPopper,
    href: "/categories/tiec-tung",
    color: "text-purple-500",
  },
  {
    name: "Nghệ thuật",
    icon: Drama,
    href: "/categories/nghe-thuat",
    color: "text-rose-500",
  },
  {
    name: "Lễ hội",
    icon: CalendarDays,
    href: "/categories/le-hoi",
    color: "text-orange-500",
  },
  {
    name: "Hẹn hò",
    icon: Heart,
    href: "/categories/hen-ho",
    color: "text-red-500",
  },
  {
    name: "Sở thích",
    icon: Gamepad2,
    href: "/categories/so-thich",
    color: "text-green-500",
  },
  {
    name: "Sự kiện",
    icon: Briefcase,
    href: "/categories/su-kien",
    color: "text-indigo-500",
  },
  {
    name: "Ẩm thực",
    icon: Utensils,
    href: "/categories/am-thuc",
    color: "text-amber-500",
  },
];

export interface FeaturedEventItem {
  id: string;
  title: string;
  category: string;
  date: string;
  dateIso: string;
  price: string;
  image: string;
  href: string;
  description?: string;
  countdown?: {
    time: string;
    isoDuration: string;
  };
}

export const featuredEventsData = {
  main: {
    id: "main-summer-fest",
    title: "ĐẠI NHẠC HỘI MÙA HÈ 2024",
    category: "Sự kiện nổi bật",
    description:
      "Trải nghiệm không gian âm nhạc đỉnh cao cùng các nghệ sĩ hàng đầu thế giới.",
    date: "25 Tháng 07, 2024",
    dateIso: "2024-07-25",
    price: "850.000đ",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBGWOK9yt4douCkZruLLTLhyzcg7daijzgbZIJeW-7aAYpZUVWiVPqMynRnlG42ERor6U1hFvCWokKyvfVQxOKQeMSQ7lCF-rcwTOVJrDbKh2NplBEH5lZSHJYOpIzX-K1jYvUvFIS1HjqR01O954DBW1tMNQAVHLqPBOlQD7WvvvaL4NJsqddl_EVFa-cMVotvILWowiRJRxvmkQEpqkFPr2X_fY9o_XO0_W5BbTCxd0yDOWhN1Z3e",
    href: "/events/dai-nhac-hoi-mua-he-2024",
    countdown: {
      time: "23 : 03 : 06",
      isoDuration: "P1DT23H3M6S",
    },
  },
  secondary: [
    {
      id: "sec-tech-summit",
      title: "TECH SUMMIT 2024",
      category: "Hội thảo",
      date: "Ngày mai",
      dateIso: "2024-10-15",
      price: "500.000đ",
      image:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuBMMDGjbs0LokbTN81ShVE9eX7L1l8N23R-z2lMORPeO-5_gQWyvMNl_yXcAhkyU6K0TYSSiTrYGlFX5ifKW9WwMBfykNvFYR_D9StFcn-eaz6md05FllJBkAIgCIyEnxA1AELCu7u4LERdOtExQtr7eWsWH4MSrltqgyV4WUw5lC9GiWLiQyL3QhudQ-OYGJIuak4TSRHIQACJOopvva91PiDO35X3kGej4DsOEHf0Xd8DFF_qHJrv",
      href: "/events/tech-summit-2024",
    },
    {
      id: "sec-play-curse",
      title: "KỊCH NÓI: LỜI NGUYỀN",
      category: "Sân khấu",
      date: "30 Tháng 12",
      dateIso: "2024-12-30",
      price: "450.000đ",
      image:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuBZQFd3nQ05c_jbP0uTo-iT9mzgG191zu01N8PN8JGM6ggTufGV_qkMybW1VoFCrD7cV0zjllN3Ck2-gFs3cExTnh2F_kLpy4YrecX6hKrUcoTUPM2GCJeoudzX4q7YdzCtzlbJlj08P2rnPhdtGKXbLC-3XQwn2tmiA-tX9SCnn13SOFYLzeVeibCQ6LZqFpFfVlmFs_0JdhtrXFJl85VElky9-4Q4Oj0Yp6risVbcrUmsIw8Pe90Z",
      href: "/events/kich-noi-loi-nguyen",
    },
  ],
};

export interface UpcomingEventItem {
  id: number;
  title: string;
  category: string;
  date: string;
  dateIso: string;
  location: string;
  price: string;
  image: string;
  href: string;
  description?: string;
}

export const upcomingTabs = [
  "Tất cả",
  "Cuối tuần này",
  "Sắp tới",
  "Âm nhạc",
  "Hội thảo",
  "Thể thao",
];

export const upcomingEventsData: UpcomingEventItem[] = [
  {
    id: 1,
    title: "Đêm Nhạc Đầm Lầy - Chill & Acoustic",
    category: "Âm nhạc",
    date: "T7, 24 Thg 11 • 20:00",
    dateIso: "2024-11-24T20:00",
    location: "Hồ Con Rùa, TP.HCM",
    price: "250.000đ",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCcLeubOmnPXu0sBzoAeHZUVl-Yx1vvGuramotYWXdsMr4ZUfStD71f4Qs23H1jCI5RL3KWXZDACPcSAZaW0HUubcRDW7_4u2ObwhzsM_mp_HwHAu6-Z1iq1Tt0I9oNSl8Ny1ttvJkmnyT7-CRPZ-0EhJXfP9lI3Tw80cFKejlUuPY91Le2DRyhuuZuBkvQp3fp_jiL9anP6qnQ7WZ3l7CF4IIV_6WuGvToG6MhRzQ8zVV9PPl1Ccf3",
    href: "/events/1",
  },
  {
    id: 2,
    title: "Hội thảo: AI trong Marketing 2024",
    category: "Hội thảo",
    date: "CN, 25 Thg 11 • 09:00",
    dateIso: "2024-11-25T09:00",
    location: "Trung tâm Hội nghị Quốc gia, Hà Nội",
    price: "Miễn phí",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBMMDGjbs0LokbTN81ShVE9eX7L1l8N23R-z2lMORPeO-5_gQWyvMNl_yXcAhkyU6K0TYSSiTrYGlFX5ifKW9WwMBfykNvFYR_D9StFcn-eaz6md05FllJBkAIgCIyEnxA1AELCu7u4LERdOtExQtr7eWsWH4MSrltqgyV4WUw5lC9GiWLiQyL3QhudQ-OYGJIuak4TSRHIQACJOopvva91PiDO35X3kGej4DsOEHf0Xd8DFF_qHJrv",
    href: "/events/2",
  },
  {
    id: 3,
    title: "Giải Bóng Đá Tứ Hùng Toàn Quốc",
    category: "Thể thao",
    date: "T2, 26 Thg 11 • 15:00",
    dateIso: "2024-11-26T15:00",
    location: "Sân Vận Động Mỹ Đình",
    price: "150.000đ",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBGWOK9yt4douCkZruLLTLhyzcg7daijzgbZIJeW-7aAYpZUVWiVPqMynRnlG42ERor6U1hFvCWokKyvfVQxOKQeMSQ7lCF-rcwTOVJrDbKh2NplBEH5lZSHJYOpIzX-K1jYvUvFIS1HjqR01O954DBW1tMNQAVHLqPBOlQD7WvvvaL4NJsqddl_EVFa-cMVotvILWowiRJRxvmkQEpqkFPr2X_fY9o_XO0_W5BbTCxd0yDOWhN1Z3e",
    href: "/events/3",
  },
  {
    id: 4,
    title: "Vở Kịch: Bóng Ma Trong Nhà Hát",
    category: "Sân khấu",
    date: "T6, 30 Thg 11 • 19:30",
    dateIso: "2024-11-30T19:30",
    location: "Nhà Hát Thành Phố, TP.HCM",
    price: "Từ 450.000đ",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBZQFd3nQ05c_jbP0uTo-iT9mzgG191zu01N8PN8JGM6ggTufGV_qkMybW1VoFCrD7cV0zjllN3Ck2-gFs3cExTnh2F_kLpy4YrecX6hKrUcoTUPM2GCJeoudzX4q7YdzCtzlbJlj08P2rnPhdtGKXbLC-3XQwn2tmiA-tX9SCnn13SOFYLzeVeibCQ6LZqFpFfVlmFs_0JdhtrXFJl85VElky9-4Q4Oj0Yp6risVbcrUmsIw8Pe90Z",
    href: "/events/4",
  },
  {
    id: 5,
    title: "Lễ Hội Ẩm Thực Đường Phố Châu Á",
    category: "Ẩm thực",
    date: "T7, 01 Thg 12 • 10:00",
    dateIso: "2024-12-01T10:00",
    location: "Công viên Lê Văn Tám",
    price: "Vào cửa tự do",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBGWOK9yt4douCkZruLLTLhyzcg7daijzgbZIJeW-7aAYpZUVWiVPqMynRnlG42ERor6U1hFvCWokKyvfVQxOKQeMSQ7lCF-rcwTOVJrDbKh2NplBEH5lZSHJYOpIzX-K1jYvUvFIS1HjqR01O954DBW1tMNQAVHLqPBOlQD7WvvvaL4NJsqddl_EVFa-cMVotvILWowiRJRxvmkQEpqkFPr2X_fY9o_XO0_W5BbTCxd0yDOWhN1Z3e",
    href: "/events/5",
  },
  {
    id: 6,
    title: "Workshop Nghệ Thuật: Vẽ Tranh Màu Nước",
    category: "Nghệ thuật",
    date: "CN, 02 Thg 12 • 14:00",
    dateIso: "2024-12-02T14:00",
    location: "Tổ hợp không gian sáng tạo, Quận 1",
    price: "300.000đ",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBMMDGjbs0LokbTN81ShVE9eX7L1l8N23R-z2lMORPeO-5_gQWyvMNl_yXcAhkyU6K0TYSSiTrYGlFX5ifKW9WwMBfykNvFYR_D9StFcn-eaz6md05FllJBkAIgCIyEnxA1AELCu7u4LERdOtExQtr7eWsWH4MSrltqgyV4WUw5lC9GiWLiQyL3QhudQ-OYGJIuak4TSRHIQACJOopvva91PiDO35X3kGej4DsOEHf0Xd8DFF_qHJrv",
    href: "/events/6",
  },
  {
    id: 7,
    title: "Hòa nhạc giao hưởng mùa đông",
    category: "Âm nhạc",
    date: "T6, 07 Thg 12 • 20:00",
    dateIso: "2024-12-07T20:00",
    location: "Học viện Âm nhạc Quốc gia",
    price: "Từ 800.000đ",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCcLeubOmnPXu0sBzoAeHZUVl-Yx1vvGuramotYWXdsMr4ZUfStD71f4Qs23H1jCI5RL3KWXZDACPcSAZaW0HUubcRDW7_4u2ObwhzsM_mp_HwHAu6-Z1iq1Tt0I9oNSl8Ny1ttvJkmnyT7-CRPZ-0EhJXfP9lI3Tw80cFKejlUuPY91Le2DRyhuuZuBkvQp3fp_jiL9anP6qnQ7WZ3l7CF4IIV_6WuGvToG6MhRzQ8zVV9PPl1Ccf3",
    href: "/events/7",
  },
  {
    id: 8,
    title: "Giải Đấu Thể Thao Điện Tử Vô Địch Quốc Gia",
    category: "Thể thao",
    date: "T7, 08 Thg 12 • 08:00",
    dateIso: "2024-12-08T08:00",
    location: "Nhà thi đấu Quân Khu 7",
    price: "200.000đ",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBZQFd3nQ05c_jbP0uTo-iT9mzgG191zu01N8PN8JGM6ggTufGV_qkMybW1VoFCrD7cV0zjllN3Ck2-gFs3cExTnh2F_kLpy4YrecX6hKrUcoTUPM2GCJeoudzX4q7YdzCtzlbJlj08P2rnPhdtGKXbLC-3XQwn2tmiA-tX9SCnn13SOFYLzeVeibCQ6LZqFpFfVlmFs_0JdhtrXFJl85VElky9-4Q4Oj0Yp6risVbcrUmsIw8Pe90Z",
    href: "/events/8",
  },
];

export interface ValuePropositionItem {
  id: string;
  icon: LucideIcon;
  title: string;
  description: string;
}
export const valuePropositions: ValuePropositionItem[] = [
  {
    id: "authentic-tickets",
    icon: Ticket,
    title: "Vé chính hãng 100%",
    description:
      "Đảm bảo vé thật tuyệt đối, được phát hành và kiểm chứng trực tiếp từ các ban tổ chức sự kiện uy tín.",
  },
  {
    id: "secure-payment",
    icon: ShieldCheck,
    title: "Thanh toán bảo mật",
    description:
      "Giao dịch an toàn chuẩn quốc tế với công nghệ mã hóa đầu cuối và đa dạng cổng thanh toán.",
  },
  {
    id: "instant-delivery",
    icon: Zap,
    title: "Nhận vé tức thì",
    description:
      "Chỉ mất 60 giây thao tác. Vé điện tử QR-code gửi trực tiếp về email và ví vé của bạn ngay lập tức.",
  },
  {
    id: "support-24-7",
    icon: Headphones,
    title: "Hỗ trợ tận tâm 24/7",
    description:
      "Đội ngũ chăm sóc khách hàng luôn sẵn sàng đồng hành, giải quyết nhanh chóng mọi sự cố trước giờ diễn.",
  },
];

export interface CtaStatItem {
  id: string;
  value: string;
  label: string;
}

export const ctaStats: CtaStatItem[] = [
  { id: "tickets", value: "2.5M+", label: "Vé đã bán" },
  { id: "events", value: "10k+", label: "Sự kiện" },
  { id: "partners", value: "5k+", label: "Đối tác" },
];

// ... thêm testimonials, stats, featured events data tương tự
