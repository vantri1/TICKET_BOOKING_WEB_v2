"use client";

import { useState } from "react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

interface EventDescriptionCardProps {
  description: string;
  onChange: (description: string) => void;
}

export function EventDescriptionCard({
  description,
  onChange,
}: EventDescriptionCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const isFilled = Boolean(description.trim());

  return (
    <Card
      className={cn(
        "transition-all duration-200 cursor-pointer select-none",
        isExpanded
          ? "ring-1 ring-primary/70 bg-card"
          : "hover:ring-primary/40 hover:bg-card/80",
      )}
      onClick={() => setIsExpanded((prev) => !prev)}
    >
      <CardHeader className="py-4">
        <div className="flex flex-col gap-1.5">
          <CardTitle className="text-base font-semibold">
            Mô tả sự kiện
          </CardTitle>

          {!isExpanded && (
            <div>
              {isFilled ? (
                <p className="text-xs text-muted-foreground line-clamp-2">
                  {description}
                </p>
              ) : (
                <p className="text-xs text-muted-foreground italic">
                  Chưa có thông tin — Nhấn để viết nội dung mô tả chi tiết sự kiện
                </p>
              )}
            </div>
          )}
        </div>
      </CardHeader>

      {isExpanded && (
        <CardContent
          className="space-y-4 pt-1 pb-5 cursor-default select-text"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="space-y-2">
            <Label htmlFor="event-full-description">
              Nội dung chi tiết chương trình
            </Label>
            <Textarea
              id="event-full-description"
              placeholder="Giới thiệu chi tiết về sự kiện, khách mời, lịch trình biểu diễn và các lưu ý quan trọng dành cho khán giả..."
              rows={6}
              value={description}
              onChange={(e) => onChange(e.target.value)}
            />
          </div>
        </CardContent>
      )}
    </Card>
  );
}
