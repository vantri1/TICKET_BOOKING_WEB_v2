export type EventStatus = "published" | "draft" | "past";

export interface OrganizationEvent {
  id: string;
  title: string;
  slug: string;
  banner: string;
  category: string;
  startDate: string; // ISO 8601
  location: string;
  isOnline: boolean;
  status: EventStatus;
  totalTickets: number;
  soldTickets: number;
  revenue: number; // VNĐ
}

export const mockOrganizationEvents: OrganizationEvent[] = [
  {
    id: "evt-01",
    title: "Đêm Nhạc Acoustic: Mùa Thu Kỷ Niệm",
    slug: "dem-nhac-acoustic-mua-thu-ky-niem",
    banner:
      "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=800&auto=format&fit=crop&q=80",
    category: "Âm nhạc",
    startDate: "2026-11-15T19:30:00",
    location: "Nhà hát Hòa Bình, TP. Hồ Chí Minh",
    isOnline: false,
    status: "published",
    totalTickets: 500,
    soldTickets: 420,
    revenue: 168000000,
  },
  {
    id: "evt-02",
    title: "Diễn Đàn Khởi Nghiệp Công Nghệ AI 2026",
    slug: "dien-dan-khoi-nghiep-cong-nghe-ai-2026",
    banner:
      "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&auto=format&fit=crop&q=80",
    category: "Hội thảo",
    startDate: "2026-12-05T08:30:00",
    location: "Trung tâm Hội nghị Quốc gia, Hà Nội",
    isOnline: false,
    status: "published",
    totalTickets: 800,
    soldTickets: 680,
    revenue: 340000000,
  },
  {
    id: "evt-03",
    title: "Workshop: Tự Do Tài Chính Cho Người Trẻ",
    slug: "workshop-tu-do-tai-chinh-cho-nguoi-tre",
    banner:
      "https://images.unsplash.com/photo-1591115765373-5207764f72e7?w=800&auto=format&fit=crop&q=80",
    category: "Giáo dục",
    startDate: "2026-11-20T14:00:00",
    location: "Trực tuyến qua Zoom",
    isOnline: true,
    status: "published",
    totalTickets: 300,
    soldTickets: 300,
    revenue: 45000000,
  },
  {
    id: "evt-04",
    title: "Lễ Hội Văn Hóa Ẩm Thực Đường Phố 2026",
    slug: "le-hoi-van-hoa-am-thuc-duong-pho-2026",
    banner:
      "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=800&auto=format&fit=crop&q=80",
    category: "Ẩm thực",
    startDate: "2026-12-24T16:00:00",
    location: "Công viên 23 Tháng 9, TP. Hồ Chí Minh",
    isOnline: false,
    status: "draft",
    totalTickets: 1200,
    soldTickets: 0,
    revenue: 0,
  },
  {
    id: "evt-05",
    title: "Giải Chạy Marathon Nối Liền Di Sản",
    slug: "giai-chay-marathon-noi-lien-di-san",
    banner:
      "https://images.unsplash.com/photo-1452626038306-9aae5e071dd3?w=800&auto=format&fit=crop&q=80",
    category: "Thể thao",
    startDate: "2027-01-10T05:00:00",
    location: "Quảng trường Ngọ Môn, Huế",
    isOnline: false,
    status: "draft",
    totalTickets: 2000,
    soldTickets: 0,
    revenue: 0,
  },
  {
    id: "evt-06",
    title: "Hòa Nhạc Giao Hưởng Mùa Hè 2026",
    slug: "hoa-nhac-giao-huong-mua-he-2026",
    banner:
      "https://images.unsplash.com/photo-1465847899084-d164df4dedc6?w=800&auto=format&fit=crop&q=80",
    category: "Âm nhạc",
    startDate: "2026-08-15T20:00:00",
    location: "Nhà hát Lớn Hà Nội",
    isOnline: false,
    status: "past",
    totalTickets: 450,
    soldTickets: 450,
    revenue: 225000000,
  },
];

// Hàm tính toán số liệu thống kê cho 4 thẻ KPI
export function getOrganizationEventStats(events: OrganizationEvent[]) {
  const totalEvents = events.length;
  const publishedEvents = events.filter((e) => e.status === "published").length;
  const totalTicketsSold = events.reduce((sum, e) => sum + e.soldTickets, 0);
  const totalCapacity = events.reduce((sum, e) => sum + e.totalTickets, 0);
  const totalRevenue = events.reduce((sum, e) => sum + e.revenue, 0);

  const salesRate =
    totalCapacity > 0
      ? Math.round((totalTicketsSold / totalCapacity) * 100)
      : 0;

  return {
    totalEvents,
    publishedEvents,
    totalTicketsSold,
    totalRevenue,
    salesRate,
  };
}
