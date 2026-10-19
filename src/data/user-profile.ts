import {
  User,
  Settings,
  KeyRound,
  Ticket,
  CalendarCheck,
  Wallet,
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
