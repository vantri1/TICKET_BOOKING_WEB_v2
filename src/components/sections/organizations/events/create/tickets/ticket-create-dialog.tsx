"use client";

import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { TicketTier, TicketType } from "@/data/organization-tickets";
import { cn } from "@/lib/utils";

interface TicketCreateDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onAddTicket: (ticket: Omit<TicketTier, "id" | "sold" | "status">) => void;
}

export function TicketCreateDialog({
  open,
  onOpenChange,
  onAddTicket,
}: TicketCreateDialogProps) {
  const [type, setType] = useState<TicketType>("paid");
  const [name, setName] = useState("");
  const [price, setPrice] = useState("100000");
  const [quantity, setQuantity] = useState("50");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    onAddTicket({
      name: name.trim(),
      type,
      price: type === "free" ? 0 : Number(price) || 0,
      quantity: Number(quantity) || 1,
    });

    // Reset & đóng modal
    setName("");
    setPrice("100000");
    setQuantity("50");
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Thêm loại vé mới</DialogTitle>
          <DialogDescription>
            Thiết lập hạng vé và số lượng mở bán cho sự kiện của bạn.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4 pt-2">
          {/* 1. Chọn loại vé: Có phí / Miễn phí bằng Shadcn Tabs */}
          <div className="space-y-2">
            <Label>Hình thức vé</Label>
            <Tabs
              value={type}
              onValueChange={(val) => setType(val as TicketType)}
              className="w-full"
            >
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="paid">Vé có phí</TabsTrigger>
                <TabsTrigger value="free">Vé miễn phí</TabsTrigger>
              </TabsList>
            </Tabs>
          </div>

          {/* 2. Tên hạng vé */}
          <div className="space-y-2">
            <Label htmlFor="ticket-name">
              Tên hạng vé <span className="text-destructive">*</span>
            </Label>
            <Input
              id="ticket-name"
              placeholder="Ví dụ: Vé Tiêu Chuẩn, Vé VIP..."
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          {/* 3. Giá vé & Số lượng */}
          <div className="grid grid-cols-2 gap-3">
            {type === "paid" && (
              <div className="space-y-2">
                <Label htmlFor="ticket-price">
                  Giá vé (VND) <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="ticket-price"
                  type="number"
                  min="1000"
                  step="1000"
                  placeholder="100000"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  required
                />
              </div>
            )}

            <div className={cn("space-y-2", type === "free" && "col-span-2")}>
              <Label htmlFor="ticket-quantity">
                Số lượng phát hành <span className="text-destructive">*</span>
              </Label>
              <Input
                id="ticket-quantity"
                type="number"
                min="1"
                placeholder="50"
                value={quantity}
                onChange={(e) => setQuantity(e.target.value)}
                required
              />
            </div>
          </div>

          <DialogFooter className="pt-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
            >
              Hủy
            </Button>
            <Button type="submit">Lưu loại vé</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
