"use client";

import { Info } from "lucide-react";

interface TicketCapacityBarProps {
  totalCapacity: number;
  totalSold: number;
}

export function TicketCapacityBar({
  totalCapacity,
  totalSold,
}: TicketCapacityBarProps) {
  return (
    <div className="flex items-center justify-between p-3.5 sm:p-4 rounded-xl bg-muted/30 border border-border/70 text-xs sm:text-sm">
      <div className="flex items-center gap-2 text-muted-foreground">
        <Info className="size-4 shrink-0 text-primary" />
        <span className="font-medium text-foreground">Sức chứa sự kiện:</span>
        <span>
          Đã bán {totalSold} / {totalCapacity} vé
        </span>
      </div>

      <span className="text-xs text-muted-foreground select-none">
        Tự động cộng dồn theo các hạng vé
      </span>
    </div>
  );
}
