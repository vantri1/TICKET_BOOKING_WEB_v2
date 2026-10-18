// 1. Types & Schema
export type TicketStatus = "upcoming" | "past" | "cancelled";

export interface SubTicket {
  ticketCode: string; // "TK-9981-01"
  qrCodeValue: string; // Token quét QR riêng của từng vé
  tierName: string; // "VVIP LOUNGE PASS"
  seatInfo: string; // "Sofa A02 - Ghế 01"
  attendeeName: string; // Tên người cầm vé: "Nguyễn Văn Trí"
  gate?: string; // "Cổng VIP 1"
  price: string; // "1.300.000đ"
}

export interface TicketItem {
  id: string; // Mã đại diện: "TK-2024-9981"
  orderId: string; // "ORD-88312"
  eventId: string;
  eventTitle: string;
  eventImage: string;
  category: string;
  location: string;
  venue: string;
  date: string;
  dateIso: string;
  time: string;
  status: TicketStatus;
  totalPrice: string;
  subTickets: SubTicket[];
}

// 2. Mock Data
export const mockTickets: TicketItem[] = [
  {
    id: "TK-2024-9981",
    orderId: "ORD-88312",
    eventId: "monsoon-music-fest-2024",
    eventTitle:
      "Lễ hội Âm nhạc Quốc tế Gió Mùa 2024 - Bữa tiệc thị giác và thính giác",
    eventImage:
      "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?auto=format&fit=crop&w=1200",
    category: "Âm nhạc",
    location: "Hồ Chí Minh",
    venue: "Trung tâm Hội chợ và Triển lãm Sài Gòn (SECC), Q.7",
    date: "24/12/2024",
    dateIso: "2024-12-24T19:00:00",
    time: "19:00 - 23:00",
    status: "upcoming",
    totalPrice: "2.600.000đ",
    subTickets: [
      {
        ticketCode: "TK-9981-01",
        qrCodeValue: "TKT-MONSOON-9981-SEAT-01-SECURE",
        tierName: "VVIP LOUNGE PASS",
        seatInfo: "Khu VVIP • Sofa A02 - Ghế 01",
        attendeeName: "Nguyễn Văn Trí",
        gate: "Cổng VIP 1",
        price: "1.300.000đ",
      },
      {
        ticketCode: "TK-9981-02",
        qrCodeValue: "TKT-MONSOON-9981-SEAT-02-SECURE",
        tierName: "VVIP LOUNGE PASS",
        seatInfo: "Khu VVIP • Sofa A02 - Ghế 02",
        attendeeName: "Lê Minh Khôi",
        gate: "Cổng VIP 1",
        price: "1.300.000đ",
      },
    ],
  },
  {
    id: "TK-2024-8412",
    orderId: "ORD-76120",
    eventId: "esports-championship-autumn",
    eventTitle: "Giải Đấu Thể Thao Điện Tử E-Sports Championship Mùa Thu",
    eventImage:
      "https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=2070&auto=format&fit=crop",
    category: "Thể thao",
    location: "Hà Nội",
    venue: "Cung Điền kinh Trong nhà Hà Nội, Nam Từ Liêm",
    date: "15/11/2024",
    dateIso: "2024-11-15T13:30:00",
    time: "13:30 - 21:00",
    status: "upcoming",
    totalPrice: "300.000đ",
    subTickets: [
      {
        ticketCode: "TK-8412-01",
        qrCodeValue: "TKT-ESPORTS-8412-SEAT-19-SECURE",
        tierName: "STANDARD PASS",
        seatInfo: "Khán đài B • Hàng 08 - Ghế 19",
        attendeeName: "Nguyễn Văn Trí",
        gate: "Cổng Khán đài B",
        price: "300.000đ",
      },
    ],
  },
  {
    id: "TK-2024-7730",
    orderId: "ORD-65201",
    eventId: "contemporary-art-exhibition",
    eventTitle: 'Triển Lãm Nghệ Thuật Đương Đại "Khoảng Lặng"',
    eventImage:
      "https://images.unsplash.com/photo-1531058020387-3be344556be6?auto=format&fit=crop&w=1200",
    category: "Triển lãm",
    location: "Đà Nẵng",
    venue: "Bảo tàng Mỹ thuật Đà Nẵng, Q. Hải Châu",
    date: "20/10/2024",
    dateIso: "2024-10-20T09:00:00",
    time: "09:00 - 18:00",
    status: "upcoming",
    totalPrice: "150.000đ",
    subTickets: [
      {
        ticketCode: "TK-7730-01",
        qrCodeValue: "TKT-ART-7730-ENTRY-SECURE",
        tierName: "EARLY BIRD TICKET",
        seatInfo: "Vé vào cửa tự do trong ngày",
        attendeeName: "Nguyễn Văn Trí",
        gate: "Cửa chính Bảo tàng",
        price: "150.000đ",
      },
    ],
  },
  {
    id: "TK-2024-4102",
    orderId: "ORD-41029",
    eventId: "tech-summit-vietnam",
    eventTitle: "Diễn Đàn Công Nghệ Đổi Mới Sáng Tạo Vietnam Tech Summit",
    eventImage:
      "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&w=1200",
    category: "Hội thảo",
    location: "Hồ Chí Minh",
    venue: "GEM Center, Q.1",
    date: "10/08/2024",
    dateIso: "2024-08-10T08:00:00",
    time: "08:00 - 17:00",
    status: "past",
    totalPrice: "850.000đ",
    subTickets: [
      {
        ticketCode: "TK-4102-01",
        qrCodeValue: "TKT-TECH-4102-CONF-SECURE",
        tierName: "CONFERENCE PASS",
        seatInfo: "Hội trường Grand Ballroom",
        attendeeName: "Nguyễn Văn Trí",
        gate: "Sảnh tầng 3",
        price: "850.000đ",
      },
    ],
  },
  {
    id: "TK-2024-3201",
    orderId: "ORD-32018",
    eventId: "vietnam-indie-music-night",
    eventTitle: "Đêm Nhạc Indie Sài Gòn - Những Giai Điệu Mộc Mạc",
    eventImage:
      "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=1200",
    category: "Âm nhạc",
    location: "Hồ Chí Minh",
    venue: "Phòng trà Bến Thành, Q.1",
    date: "15/06/2024",
    dateIso: "2024-06-15T20:00:00",
    time: "20:00 - 22:30",
    status: "past",
    totalPrice: "600.000đ",
    subTickets: [
      {
        ticketCode: "TK-3201-01",
        qrCodeValue: "TKT-INDIE-3201-GA-01-SECURE",
        tierName: "STANDARD GA",
        seatInfo: "Bàn số 14 - Ghế 1",
        attendeeName: "Nguyễn Văn Trí",
        gate: "Cửa vào tầng trệt",
        price: "300.000đ",
      },
      {
        ticketCode: "TK-3201-02",
        qrCodeValue: "TKT-INDIE-3201-GA-02-SECURE",
        tierName: "STANDARD GA",
        seatInfo: "Bàn số 14 - Ghế 2",
        attendeeName: "Trần Thu Trang",
        gate: "Cửa vào tầng trệt",
        price: "300.000đ",
      },
    ],
  },
  {
    id: "TK-2024-1904",
    orderId: "ORD-19042",
    eventId: "acoustic-autumn-night",
    eventTitle: "Đêm Nhạc Acoustic Mùa Thu (Sự kiện đã hủy bởi BTC)",
    eventImage:
      "https://images.unsplash.com/photo-1465847899084-d164df4dedc6?auto=format&fit=crop&w=1200",
    category: "Âm nhạc",
    location: "Hà Nội",
    venue: "Nhà hát Lớn Hà Nội, Hoàn Kiếm",
    date: "05/05/2024",
    dateIso: "2024-05-05T19:30:00",
    time: "19:30 - 21:30",
    status: "cancelled",
    totalPrice: "500.000đ",
    subTickets: [
      {
        ticketCode: "TK-1904-01",
        qrCodeValue: "TKT-ACOUSTIC-1904-CAN-SECURE",
        tierName: "VIP PASS",
        seatInfo: "Tầng 1 • Hàng D - Ghế 08",
        attendeeName: "Nguyễn Văn Trí",
        gate: "Cổng chính",
        price: "500.000đ",
      },
    ],
  },
];

// 3. Helper lấy vé theo ID
export function getTicketById(id: string): TicketItem | undefined {
  return mockTickets.find((ticket) => ticket.id === id);
}
