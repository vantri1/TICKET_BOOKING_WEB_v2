export type TicketType = "paid" | "free" | "donation";
export type TicketStatus = "on_sale" | "paused";
export type TicketVisibility = "visible" | "hidden";

export interface TicketTier {
  id: string;
  name: string;
  type: TicketType;
  price: number;
  quantity: number;
  sold: number;
  status: TicketStatus;
  startDate?: string;
  startTime?: string;
  endDate?: string;
  endTime?: string;
  emailOnSoldOut?: boolean;
  showSalesEndStatusAtCheckout?: boolean;
  description?: string;
  visibility?: TicketVisibility;
  minQuantityPerOrder?: number;
  maxQuantityPerOrder?: number;
}

export const initialTicketTiers: TicketTier[] = [
  {
    id: "ticket-1",
    name: "Vé vào cửa chung (GA)",
    type: "paid",
    price: 150000,
    quantity: 100,
    sold: 0,
    status: "on_sale",
    startDate: "2026-10-28",
    startTime: "00:00",
    endDate: "2026-11-20",
    endTime: "19:00",
    emailOnSoldOut: true,
    showSalesEndStatusAtCheckout: true,
    visibility: "visible",
    minQuantityPerOrder: 1,
    maxQuantityPerOrder: 10,
  },
  {
    id: "ticket-2",
    name: "Vé VIP (Bao gồm đồ uống & Check-in ưu tiên)",
    type: "paid",
    price: 350000,
    quantity: 20,
    sold: 0,
    status: "on_sale",
    startDate: "2026-10-28",
    startTime: "00:00",
    endDate: "2026-11-20",
    endTime: "19:00",
    emailOnSoldOut: true,
    showSalesEndStatusAtCheckout: true,
    visibility: "visible",
    minQuantityPerOrder: 1,
    maxQuantityPerOrder: 5,
  },
];
