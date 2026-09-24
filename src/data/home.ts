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

export const faqItems = [
  {
    question: "Làm thế nào để nhận vé sau khi thanh toán?",
    answer: "Vé điện tử sẽ được gửi trực tiếp vào email...",
  },
  {
    question: "Tôi có thể hoàn hủy vé không?",
    answer: "Chính sách hoàn hủy phụ thuộc vào từng ban tổ chức...",
  },
  {
    question: "Hình thức thanh toán nào được chấp nhận?",
    answer: "Chúng tôi chấp nhận thẻ tín dụng/ghi nợ...",
  },
];

// ... thêm testimonials, stats, featured events data tương tự
