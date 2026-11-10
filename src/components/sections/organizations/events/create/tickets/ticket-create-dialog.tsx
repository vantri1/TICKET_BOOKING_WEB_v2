"use client";

import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Switch } from "@/components/ui/switch";
import { Checkbox } from "@/components/ui/checkbox";
import { Textarea } from "@/components/ui/textarea";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type {
  TicketTier,
  TicketType,
  TicketVisibility,
} from "@/data/organization-tickets";
import { cn } from "@/lib/utils";
import { Bell, ChevronDown } from "lucide-react";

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
  // 1. Loại vé & Thông tin cơ bản
  const [type, setType] = useState<TicketType>("paid");
  const [name, setName] = useState("");
  const [price, setPrice] = useState("100000");
  const [quantity, setQuantity] = useState("50");

  // 2. Thời gian mở bán (Sales Dates & Times)
  const [startDate, setStartDate] = useState("2026-10-28");
  const [startTime, setStartTime] = useState("00:00");
  const [endDate, setEndDate] = useState("2026-11-20");
  const [endTime, setEndTime] = useState("19:00");

  // 3. Thông báo qua email khi hết vé
  const [emailOnSoldOut, setEmailOnSoldOut] = useState(true);

  // 4. Cài đặt nâng cao (Advanced settings)
  const [isAdvancedOpen, setIsAdvancedOpen] = useState(false);
  const [showSalesEndStatusAtCheckout, setShowSalesEndStatusAtCheckout] =
    useState(true);
  const [description, setDescription] = useState("");
  const [visibility, setVisibility] = useState<TicketVisibility>("visible");
  const [minQuantity, setMinQuantity] = useState("1");
  const [maxQuantity, setMaxQuantity] = useState("10");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    onAddTicket({
      name: name.trim(),
      type,
      price: type === "free" ? 0 : type === "donation" ? 0 : Number(price) || 0,
      quantity: Number(quantity) || 1,
      startDate,
      startTime,
      endDate,
      endTime,
      emailOnSoldOut,
      showSalesEndStatusAtCheckout,
      description: description.trim() || undefined,
      visibility,
      minQuantityPerOrder: Number(minQuantity) || 1,
      maxQuantityPerOrder: Number(maxQuantity) || 10,
    });

    // Reset về giá trị mặc định & đóng modal
    setName("");
    setPrice("100000");
    setQuantity("50");
    setDescription("");
    setIsAdvancedOpen(false);
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-xl max-h-[88vh] overflow-y-auto no-scrollbar">
        <DialogHeader>
          <DialogTitle>Thêm vé</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-5 pt-1 min-w-0">
          {/* 1. Chọn loại vé: Có phí / Miễn phí / Quyên góp bằng Tabs variant="line" */}
          <div className="space-y-2">
            <Tabs
              value={type}
              onValueChange={(val) => setType(val as TicketType)}
              className="w-full"
            >
              <TabsList
                variant="line"
                className="w-full justify-start border-b border-border/70 rounded-none pb-1 gap-4 sm:gap-6 overflow-x-auto no-scrollbar"
              >
                <TabsTrigger
                  value="paid"
                  className="pb-2 text-sm font-medium shrink-0"
                >
                  Có phí
                </TabsTrigger>
                <TabsTrigger
                  value="free"
                  className="pb-2 text-sm font-medium shrink-0"
                >
                  Miễn phí
                </TabsTrigger>
                <TabsTrigger
                  value="donation"
                  className="pb-2 text-sm font-medium shrink-0"
                >
                  Ủng hộ
                </TabsTrigger>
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
              placeholder="Ví dụ: Vé Tiêu Chuẩn (GA), Vé VIP..."
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          {/* 3. Giá vé & Số lượng phát hành */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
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

            {type === "donation" && (
              <div className="space-y-2">
                <Label htmlFor="ticket-donation-note">Hình thức ủng hộ</Label>
                <div className="h-8 flex items-center px-3 rounded-lg border border-border bg-muted/40 text-xs text-muted-foreground">
                  Người mua tự do nhập số tiền đóng góp khi thanh toán
                </div>
              </div>
            )}

            <div
              className={cn("space-y-2", type === "free" && "sm:col-span-2")}
            >
              <Label htmlFor="ticket-quantity">
                Số lượng vé phát hành{" "}
                <span className="text-destructive">*</span>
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

          {/* 4. Thời gian mở bán (Sales Dates & Times) */}
          <div className="space-y-3 pt-2 border-t border-border/70">
            {/* Hàng 1: Bắt đầu bán */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label htmlFor="sales-start-date" className="text-xs">
                  Ngày bắt đầu bán <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="sales-start-date"
                  type="date"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  required
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="sales-start-time" className="text-xs">
                  Giờ bắt đầu
                </Label>
                <Input
                  id="sales-start-time"
                  type="time"
                  value={startTime}
                  onChange={(e) => setStartTime(e.target.value)}
                />
              </div>
            </div>

            {/* Hàng 2: Kết thúc bán */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label htmlFor="sales-end-date" className="text-xs">
                  Ngày kết thúc bán <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="sales-end-date"
                  type="date"
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                  required
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="sales-end-time" className="text-xs">
                  Giờ kết thúc
                </Label>
                <Input
                  id="sales-end-time"
                  type="time"
                  value={endTime}
                  onChange={(e) => setEndTime(e.target.value)}
                />
              </div>
            </div>
          </div>

          {/* 5. Nút thông báo qua email khi hết vé */}
          <div className="flex items-center justify-between py-2">
            <div className="flex items-center gap-2.5">
              <Bell className="size-4 text-primary shrink-0" />
              <div className="space-y-0.5">
                <p className="text-xs sm:text-sm font-medium text-foreground">
                  Thông báo qua email khi loại vé này hết vé
                </p>
              </div>
            </div>
            <Switch
              id="ticket-email-soldout"
              checked={emailOnSoldOut}
              onCheckedChange={setEmailOnSoldOut}
            />
          </div>

          {/* 6. Phần cài đặt nâng cao (Advanced settings) sử dụng Collapsible chuẩn Shadcn */}
          <Collapsible
            open={isAdvancedOpen}
            onOpenChange={setIsAdvancedOpen}
            className="border-t border-border/70 pt-2"
          >
            <CollapsibleTrigger
              type="button"
              className="flex items-center justify-between w-full h-auto p-0 py-2 text-sm font-semibold text-foreground hover:text-primary transition-colors cursor-pointer select-none"
            >
              <span>Cài đặt nâng cao (Advanced settings)</span>
              <ChevronDown
                className={cn(
                  "size-4 text-muted-foreground transition-transform duration-200",
                  isAdvancedOpen && "rotate-180",
                )}
              />
            </CollapsibleTrigger>

            <CollapsibleContent className="space-y-4 pt-3 pb-1">
                {/* 6.1 Checkbox hiển thị ngày kết thúc và trạng thái */}
                <div className="flex items-start gap-2.5">
                  <Checkbox
                    id="show-sale-end"
                    checked={showSalesEndStatusAtCheckout}
                    onCheckedChange={(val) =>
                      setShowSalesEndStatusAtCheckout(Boolean(val))
                    }
                  />
                  <Label
                    htmlFor="show-sale-end"
                    className="text-xs sm:text-sm font-normal text-muted-foreground leading-snug cursor-pointer"
                  >
                    Hiển thị thời hạn kết thúc bán và trạng thái vé trên trang
                    thanh toán
                  </Label>
                </div>

                {/* 6.2 Mô tả chi tiết vé kèm bộ đếm ký tự */}
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <Label htmlFor="ticket-description" className="text-xs">
                      Mô tả hạng vé
                    </Label>
                    <span className="text-[11px] text-muted-foreground">
                      {description.length}/2500
                    </span>
                  </div>
                  <Textarea
                    id="ticket-description"
                    maxLength={2500}
                    rows={3}
                    placeholder="Mô tả chi tiết quyền lợi hạng vé cho người tham dự..."
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                  />
                </div>

                {/* 6.3 Chế độ hiển thị (Visibility) */}
                <div className="space-y-1.5">
                  <Label htmlFor="ticket-visibility" className="text-xs">
                    Chế độ hiển thị
                  </Label>
                  <Select
                    value={visibility}
                    onValueChange={(val) =>
                      val && setVisibility(val as TicketVisibility)
                    }
                  >
                    <SelectTrigger id="ticket-visibility" className="w-full">
                      <SelectValue placeholder="Chọn chế độ hiển thị" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectGroup>
                        <SelectItem value="visible">
                          Công khai (Visible) - Hiển thị trên trang đặt vé
                        </SelectItem>
                        <SelectItem value="hidden">
                          Ẩn (Hidden) - Chỉ người có liên kết trực tiếp mới thấy
                        </SelectItem>
                      </SelectGroup>
                    </SelectContent>
                  </Select>
                </div>

                {/* 6.4 Số lượng vé mỗi đơn hàng (Tickets per order) */}
                <div className="space-y-1.5">
                  <Label className="text-xs font-medium">
                    Số lượng vé trên mỗi đơn hàng
                  </Label>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <span className="text-[11px] text-muted-foreground">
                        Tối thiểu (Min){" "}
                        <span className="text-destructive">*</span>
                      </span>
                      <Input
                        type="number"
                        min="1"
                        value={minQuantity}
                        onChange={(e) => setMinQuantity(e.target.value)}
                        required
                      />
                    </div>
                    <div className="space-y-1">
                      <span className="text-[11px] text-muted-foreground">
                        Tối đa (Max) <span className="text-destructive">*</span>
                      </span>
                      <Input
                        type="number"
                        min="1"
                        value={maxQuantity}
                        onChange={(e) => setMaxQuantity(e.target.value)}
                        required
                      />
                    </div>
                  </div>
                </div>
            </CollapsibleContent>
          </Collapsible>

          <DialogFooter className="pt-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
            >
              Hủy
            </Button>
            <Button type="submit">Lưu</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
