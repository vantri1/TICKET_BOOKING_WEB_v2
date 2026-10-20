import {
  User,
  Settings,
  KeyRound,
  Ticket,
  CalendarCheck,
  Wallet,
  ReceiptText,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

export interface SettingsNavItem {
  title: string;
  href: string;
  icon: LucideIcon;
}

export interface UserMetric {
  id: string;
  label: string;
  value: string;
  icon: LucideIcon;
}

export const settingsNavItems: SettingsNavItem[] = [
  {
    title: "Thông tin cá nhân",
    href: "/settings",
    icon: User,
  },
  {
    title: "Chỉnh sửa tài khoản",
    href: "/settings/account",
    icon: Settings,
  },
  {
    title: "Mật khẩu & Bảo mật",
    href: "/settings/security",
    icon: KeyRound,
  },
  {
    title: "Đơn hàng & Hóa đơn",
    href: "/settings/orders",
    icon: ReceiptText,
  },
];

export const mockUserMetrics: UserMetric[] = [
  {
    id: "tickets-bought",
    label: "Số vé đã mua",
    value: "8 vé",
    icon: Ticket,
  },
  {
    id: "events-attended",
    label: "Sự kiện tham gia",
    value: "5 sự kiện",
    icon: CalendarCheck,
  },
  {
    id: "total-spent",
    label: "Tổng chi tiêu",
    value: "4.850.000 ₫",
    icon: Wallet,
  },
];

export interface LoginSession {
  id: string;
  device: string;
  browser: string;
  location: string;
  ip: string;
  lastActive: string;
  isCurrent: boolean;
}

export const mockLoginSessions: LoginSession[] = [
  {
    id: "sess-1",
    device: "Windows PC",
    browser: "Chrome 128.0",
    location: "TP. Hồ Chí Minh, Việt Nam",
    ip: "118.69.142.88",
    lastActive: "Đang hoạt động",
    isCurrent: true,
  },
  {
    id: "sess-2",
    device: "iPhone 15 Pro",
    browser: "Safari Mobile 18.0",
    location: "TP. Hồ Chí Minh, Việt Nam",
    ip: "14.232.208.12",
    lastActive: "2 ngày trước",
    isCurrent: false,
  },
  {
    id: "sess-3",
    device: "MacBook Pro",
    browser: "Firefox 130.0",
    location: "Hà Nội, Việt Nam",
    ip: "115.79.42.190",
    lastActive: "Tuần trước",
    isCurrent: false,
  },
];

// --- Schema Đơn hàng & Hóa đơn ---
export type OrderStatus = "completed" | "processing" | "refunded" | "cancelled";

export interface OrderTicketLine {
  tierName: string;
  quantity: number;
  unitPrice: string;
  amount: string;
}

export interface OrderInvoice {
  id: string;
  orderNumber: string; // "ORD-2024-88312"
  invoiceNumber: string; // "0008924"
  lookupCode: string; // "TLX8924A91XF"
  taxAuthorityCode: string; // "TCT-0008924-TLX"
  eventTitle: string; // Tên sự kiện
  eventImage: string; // Thumbnail sự kiện
  category: string; // "Hòa nhạc", "Công nghệ", "Giao hưởng"
  venue: string; // Địa điểm tổ chức
  eventDate: string; // "20:00 — Thứ Sáu, 15/11/2024"
  purchaseDate: string; // "24/12/2024 14:30"
  purchaseDateIso: string; // "2024-12-24T14:30:00"
  items: OrderTicketLine[]; // Danh sách các hạng vé
  totalQuantity: number; // Tổng số vé
  paymentMethod: string; // "Thẻ Visa Infinite (•••• 4242)", "VNPAY QR"...
  subtotal: string; // "2.500.000 ₫"
  vatAmount: string; // "200.000 ₫"
  totalAmount: string; // "2.700.000 ₫"
  inWords: string; // Số tiền viết bằng chữ
  privilegeNote?: string; // Đặc quyền VIP / Lounge
  status: OrderStatus;
  billingCustomer: {
    name: string;
    email: string;
    phone: string;
    company?: string;
    taxId?: string;
    address?: string;
  };
}

export const mockOrders: OrderInvoice[] = [
  {
    id: "ord-1",
    orderNumber: "ORD-2024-88312",
    invoiceNumber: "0008924",
    lookupCode: "TLX8924A91XF",
    taxAuthorityCode: "TCT-0008924-TLX",
    eventTitle: "Symphony of the Night: Electronic Edition",
    eventImage:
      "https://images.unsplash.com/photo-1465847899084-d164df4dedc6?auto=format&fit=crop&w=1200",
    category: "Hòa Nhạc Giao Hưởng",
    venue: "Nhà hát Lớn Hà Nội — Số 1 Tràng Tiền, Hoàn Kiếm, Hà Nội",
    eventDate: "20:00 — Thứ Sáu, 15/11/2024",
    purchaseDate: "24/12/2024 — 14:30",
    purchaseDateIso: "2024-12-24T14:30:00",
    items: [
      {
        tierName: "VIP Box (Hàng A — Ghế 12)",
        quantity: 1,
        unitPrice: "1.500.000 ₫",
        amount: "1.500.000 ₫",
      },
      {
        tierName: "Standard Zone Pass",
        quantity: 2,
        unitPrice: "500.000 ₫",
        amount: "1.000.000 ₫",
      },
    ],
    totalQuantity: 3,
    paymentMethod: "VNPAY QR",
    subtotal: "2.500.000 ₫",
    vatAmount: "200.000 ₫",
    totalAmount: "2.700.000 ₫",
    inWords: "Hai triệu bảy trăm nghìn đồng chẵn.",
    privilegeNote:
      "Bao gồm đặc quyền Lounge tiếp đón, Welcome Champagne & Quà lưu niệm VIP",
    status: "completed",
    billingCustomer: {
      name: "Nguyễn Văn Trí",
      email: "vantri@ticketluxe.vn",
      phone: "+84 912 345 678",
      company: "CÔNG TY TNHH ĐẦU TƯ & NGHỆ THUẬT LUXARTS",
      taxId: "0109876543",
      address: "Tòa nhà Heritage, 68 Nguyễn Huệ, Quận 1, TP. Hồ Chí Minh",
    },
  },
  {
    id: "ord-2",
    orderNumber: "ORD-2025-77401",
    invoiceNumber: "0007740",
    lookupCode: "TLX77401B22YK",
    taxAuthorityCode: "TCT-0007740-TLX",
    eventTitle: "Tech Innovators Summit Vietnam 2025",
    eventImage:
      "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1200",
    category: "Hội Nghị Công Nghệ",
    venue: "Trung tâm Hội chợ và Triển lãm Sài Gòn (SECC), Q.7, TP.HCM",
    eventDate: "08:30 — Thứ Bảy, 18/01/2025",
    purchaseDate: "15/01/2025 — 09:15",
    purchaseDateIso: "2025-01-15T09:15:00",
    items: [
      {
        tierName: "Premium Business Pass",
        quantity: 2,
        unitPrice: "900.000 ₫",
        amount: "1.800.000 ₫",
      },
    ],
    totalQuantity: 2,
    paymentMethod: "Thẻ Visa Infinite (•••• 4242)",
    subtotal: "1.800.000 ₫",
    vatAmount: "144.000 ₫",
    totalAmount: "1.944.000 ₫",
    inWords: "Một triệu chín trăm bốn mươi bốn nghìn đồng chẵn.",
    privilegeNote:
      "Bao gồm tiệc Buffet trưa kết nối B2B và bộ tài liệu diễn giả",
    status: "processing",
    billingCustomer: {
      name: "Nguyễn Văn Trí",
      email: "vantri@ticketluxe.vn",
      phone: "+84 912 345 678",
      address: "Quận 1, TP. Hồ Chí Minh",
    },
  },
  {
    id: "ord-3",
    orderNumber: "ORD-2024-66109",
    invoiceNumber: "0006610",
    lookupCode: "TLX66109C33ZZ",
    taxAuthorityCode: "TCT-0006610-TLX",
    eventTitle: "Đêm Nhạc Giao Hưởng Mùa Thu Symphony",
    eventImage:
      "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?auto=format&fit=crop&w=1200",
    category: "Âm Nhạc Cổ Điển",
    venue: "Nhà hát Thành phố Hồ Chí Minh — Số 7 Công Trường Lam Sơn, Q.1",
    eventDate: "19:30 — Chủ Nhật, 10/11/2024",
    purchaseDate: "10/11/2024 — 20:00",
    purchaseDateIso: "2024-11-10T20:00:00",
    items: [
      {
        tierName: "Ghế Khán Phòng Hạng A",
        quantity: 1,
        unitPrice: "800.000 ₫",
        amount: "800.000 ₫",
      },
    ],
    totalQuantity: 1,
    paymentMethod: "Ví MoMo",
    subtotal: "800.000 ₫",
    vatAmount: "64.000 ₫",
    totalAmount: "864.000 ₫",
    inWords: "Tám trăm sáu mươi tư nghìn đồng chẵn.",
    status: "refunded",
    billingCustomer: {
      name: "Nguyễn Văn Trí",
      email: "vantri@ticketluxe.vn",
      phone: "+84 912 345 678",
      address: "Quận 1, TP. Hồ Chí Minh",
    },
  },
];

export function getOrderById(id: string): OrderInvoice | undefined {
  return mockOrders.find(
    (order) =>
      order.id === id || order.orderNumber.toLowerCase() === id.toLowerCase(),
  );
}
