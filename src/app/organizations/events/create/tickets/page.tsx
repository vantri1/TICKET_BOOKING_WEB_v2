"use client";

import { useState } from "react";
import Link from "next/link";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  initialTicketTiers,
  type TicketTier,
} from "@/data/organization-tickets";
import { TicketTierItem } from "@/components/sections/organizations/events/create/tickets/ticket-tier-item";
import { TicketCapacityBar } from "@/components/sections/organizations/events/create/tickets/ticket-capacity-bar";
import { TicketCreateDialog } from "@/components/sections/organizations/events/create/tickets/ticket-create-dialog";
import { Plus, Ticket } from "lucide-react";

export default function EventTicketsPage() {
  const [tickets, setTickets] = useState<TicketTier[]>(initialTicketTiers);
  const [isCreateOpen, setIsCreateOpen] = useState(false);

  const totalCapacity = tickets.reduce((acc, t) => acc + t.quantity, 0);
  const totalSold = tickets.reduce((acc, t) => acc + t.sold, 0);

  const handleToggleStatus = (id: string) => {
    setTickets((prev) =>
      prev.map((t) =>
        t.id === id
          ? { ...t, status: t.status === "on_sale" ? "paused" : "on_sale" }
          : t,
      ),
    );
  };

  const handleDelete = (id: string) => {
    setTickets((prev) => prev.filter((t) => t.id !== id));
  };

  const handleAddTicket = (
    newTicket: Omit<TicketTier, "id" | "sold" | "status">,
  ) => {
    const ticket: TicketTier = {
      ...newTicket,
      id: `ticket-${Date.now()}`,
      sold: 0,
      status: "on_sale",
    };
    setTickets((prev) => [...prev, ticket]);
  };

  return (
    <div className="space-y-6">
      {/* 1. Thanh thao tác trên đầu danh sách vé */}
      <div className="flex items-center justify-between">
        <div className="space-y-0.5">
          <h2 className="text-base sm:text-lg font-semibold text-foreground">
            Danh sách hạng vé ({tickets.length})
          </h2>
          <p className="text-xs text-muted-foreground">
            Kéo thả để thay đổi thứ tự hiển thị của các loại vé trên trang đặt
            vé.
          </p>
        </div>

        <Button onClick={() => setIsCreateOpen(true)} className="gap-1.5">
          <Plus />
          <span>Thêm vé</span>
        </Button>
      </div>

      {/* 2. Danh sách các hạng vé */}
      {tickets.length === 0 ? (
        <div className="text-center py-12 border border-dashed border-border rounded-xl space-y-3 bg-card/50">
          <div className="size-10 rounded-full bg-muted flex items-center justify-center mx-auto text-muted-foreground">
            <Ticket className="size-5" />
          </div>
          <div className="space-y-1">
            <p className="text-sm font-semibold text-foreground">
              Chưa có loại vé nào
            </p>
            <p className="text-xs text-muted-foreground max-w-sm mx-auto">
              Tạo ít nhất một hạng vé để khán giả có thể đăng ký hoặc mua vé
              tham dự sự kiện.
            </p>
          </div>
          <Button
            onClick={() => setIsCreateOpen(true)}
            variant="outline"
            size="sm"
          >
            <Plus />
            <span>Thêm loại vé đầu tiên</span>
          </Button>
        </div>
      ) : (
        <div className="space-y-3">
          {tickets.map((ticket) => (
            <TicketTierItem
              key={ticket.id}
              ticket={ticket}
              onToggleStatus={handleToggleStatus}
              onDelete={handleDelete}
            />
          ))}

          {/* Dòng tổng kết sức chứa */}
          <TicketCapacityBar
            totalCapacity={totalCapacity}
            totalSold={totalSold}
          />
        </div>
      )}

      {/* 3. Chân trang: Các nút điều hướng luồng Wizard */}
      <div className="flex items-center justify-between pt-4 border-t border-border/70">
        <Link
          href="/organizations/events/create"
          className={buttonVariants({ variant: "outline" })}
        >
          Quay lại
        </Link>

        <Button
          nativeButton={false}
          render={<Link href="/organizations/events/create/publish" />}
          disabled={tickets.length === 0}
        >
          Lưu & Tiếp tục
        </Button>
      </div>

      {/* 4. Modal tạo vé */}
      <TicketCreateDialog
        open={isCreateOpen}
        onOpenChange={setIsCreateOpen}
        onAddTicket={handleAddTicket}
      />
    </div>
  );
}
