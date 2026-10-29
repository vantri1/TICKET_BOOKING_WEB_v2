"use client";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import type { TicketTier } from "@/data/organization-tickets";
import { cn } from "@/lib/utils";
import { GripVertical, MoreVertical, Pause, Play, Trash2 } from "lucide-react";

interface TicketTierItemProps {
  ticket: TicketTier;
  onToggleStatus: (id: string) => void;
  onDelete: (id: string) => void;
}

export function TicketTierItem({
  ticket,
  onToggleStatus,
  onDelete,
}: TicketTierItemProps) {
  const isFree = ticket.type === "free";
  const isDonation = ticket.type === "donation";
  const isOnSale = ticket.status === "on_sale";

  const formattedPrice = isFree
    ? "Miễn phí"
    : isDonation
      ? "Ủng hộ (Tùy tâm)"
      : new Intl.NumberFormat("vi-VN", {
          style: "currency",
          currency: "VND",
        }).format(ticket.price);

  // Định dạng thời gian kết thúc bán vé
  const formatSaleTime = () => {
    if (!ticket.endDate) return null;
    let datePart = ticket.endDate;
    let timePart = ticket.endTime || "";

    if (ticket.endDate.includes("T")) {
      const [d, t] = ticket.endDate.split("T");
      datePart = d;
      if (!timePart) timePart = t.slice(0, 5);
    }

    const parts = datePart.split("-");
    const formattedDate =
      parts.length === 3 ? `${parts[2]}/${parts[1]}/${parts[0]}` : datePart;

    return timePart ? `${timePart}, ${formattedDate}` : formattedDate;
  };

  const saleTimeText = formatSaleTime();

  return (
    <div className="flex items-center gap-3 p-3.5 sm:p-4 rounded-xl bg-card ring-1 ring-foreground/10 hover:ring-primary/40 transition-all select-none">
      {/* 1. Drag Handle Icon */}
      <div className="text-muted-foreground/60 cursor-grab active:cursor-grabbing hover:text-foreground shrink-0">
        <GripVertical className="size-4" />
      </div>

      {/* 2. Thông tin chính của vé */}
      <div className="flex-1 min-w-0 space-y-1">
        <div className="flex items-center gap-2">
          <span className="text-sm sm:text-base font-semibold text-foreground truncate">
            {ticket.name}
          </span>
          {isFree && (
            <span className="text-[10px] uppercase font-semibold px-1.5 py-0.5 rounded bg-muted text-muted-foreground">
              Free
            </span>
          )}
          {isDonation && (
            <span className="text-[10px] uppercase font-semibold px-1.5 py-0.5 rounded bg-primary/10 text-primary">
              Donation
            </span>
          )}
        </div>

        <div className="flex items-center gap-2 text-xs text-muted-foreground flex-wrap">
          <span
            className={cn(
              "size-2 rounded-full shrink-0",
              isOnSale ? "bg-emerald-500" : "bg-muted-foreground/40",
            )}
          />
          <span>{isOnSale ? "Đang mở bán" : "Tạm dừng bán"}</span>
          <span>•</span>
          <span>Đã bán: {ticket.sold}/{ticket.quantity}</span>
          {saleTimeText && (
            <>
              <span>•</span>
              <span>Hạn bán: {saleTimeText}</span>
            </>
          )}
        </div>
      </div>

      {/* 3. Giá vé */}
      <div className="text-right shrink-0">
        <span className="text-sm sm:text-base font-semibold text-foreground">
          {formattedPrice}
        </span>
      </div>

      {/* 4. Menu Thao tác 3 chấm */}
      <DropdownMenu>
        <DropdownMenuTrigger
          className="size-8 inline-flex items-center justify-center rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted/50 transition-colors cursor-pointer"
          aria-label="Tùy chọn vé"
        >
          <MoreVertical className="size-4" />
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-44">
          <DropdownMenuItem onClick={() => onToggleStatus(ticket.id)}>
            {isOnSale ? (
              <>
                <Pause className="mr-2 size-4 text-muted-foreground" />
                <span>Tạm dừng bán</span>
              </>
            ) : (
              <>
                <Play className="mr-2 size-4 text-emerald-500" />
                <span>Tiếp tục mở bán</span>
              </>
            )}
          </DropdownMenuItem>
          <DropdownMenuItem
            onClick={() => onDelete(ticket.id)}
            className="text-destructive focus:text-destructive"
          >
            <Trash2 className="mr-2 size-4" />
            <span>Xóa vé</span>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}
