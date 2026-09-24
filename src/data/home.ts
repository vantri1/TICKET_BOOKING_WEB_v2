import { siteConfig } from "./site";

// Tách static content ra file riêng — sau này dễ thay bằng CMS/API
export const heroContent = {
  title: "Tìm kiếm sự kiện tuyệt vời đang diễn ra tại",
  highlight: "thành phố",
  titleEnd: "của bạn.",
  description: `Khám phá các buổi hòa nhạc, hội thảo, thể thao và sân khấu hấp dẫn nhất. Đặt vé ngay hôm nay với ${siteConfig.name}.`,
  searchPlaceholder: "Tìm kiếm sự kiện, nghệ sĩ...",
  locationPlaceholder: "Thành phố",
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

export const categories = [
  { icon: "Music", label: "Hòa nhạc", href: "/events?cat=concert" },
  { icon: "GraduationCap", label: "Hội thảo", href: "/events?cat=conference" },
  { icon: "Trophy", label: "Thể thao", href: "/events?cat=sports" },
  { icon: "Drama", label: "Sân khấu", href: "/events?cat=theater" },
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
