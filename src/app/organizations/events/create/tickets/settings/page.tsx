"use client";

import { useState } from "react";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

export default function TicketSettingsPage() {
  const [displayRemaining, setDisplayRemaining] = useState(false);
  const [endedMessage, setEndedMessage] = useState("");

  return (
    <div className="space-y-6">
      {/* 1. Cài đặt hiển thị */}
      <div className="space-y-3">
        <h2 className="text-base font-semibold text-foreground">
          Cài đặt hiển thị
        </h2>
        <div className="flex items-center gap-2.5">
          <Checkbox
            id="display-remaining"
            checked={displayRemaining}
            onCheckedChange={(val) => setDisplayRemaining(Boolean(val))}
          />
          <Label
            htmlFor="display-remaining"
            className="text-sm font-normal text-foreground cursor-pointer"
          >
            Hiển thị số lượng vé còn lại
          </Label>
        </div>
      </div>

      {/* 2. Thông điệp khi kết thúc bán vé */}
      <div className="space-y-2">
        <h2 className="text-base font-semibold text-foreground">
          Thông điệp khi kết thúc bán vé
        </h2>
        <Textarea
          rows={3}
          placeholder="Ví dụ: Sự kiện đã kết thúc thời gian bán vé..."
          value={endedMessage}
          onChange={(e) => setEndedMessage(e.target.value)}
        />
      </div>

      {/* 3. Nút lưu cài đặt */}
      <div className="pt-2">
        <Button>Lưu cài đặt</Button>
      </div>
    </div>
  );
}
