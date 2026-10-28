export type TicketType = "paid" | "free" | "donation";
export type TicketStatus = "on_sale" | "paused";

export interface TicketTier {
  id: string;
  name: string;
  type: TicketType;
  price: number;
  quantity: number;
  sold: number;
  status: TicketStatus;
  endDate?: string;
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
    endDate: "2026-11-20T19:00",
  },
  {
    id: "ticket-2",
    name: "Vé VIP (Bao gồm đồ uống & Check-in ưu tiên)",
    type: "paid",
    price: 350000,
    quantity: 20,
    sold: 0,
    status: "on_sale",
    endDate: "2026-11-20T19:00",
  },
];
