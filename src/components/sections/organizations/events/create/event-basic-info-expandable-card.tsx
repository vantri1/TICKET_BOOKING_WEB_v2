"use client";

import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { eventCategories } from "@/data/organization-events";
import { cn } from "@/lib/utils";

interface EventBasicInfoExpandableCardProps {
  title: string;
  category: string;
  summary: string;
  onChange: (
    fields: Partial<{
      title: string;
      category: string;
      summary: string;
    }>,
  ) => void;
}

export function EventBasicInfoExpandableCard({
  title,
  category,
  summary,
  onChange,
}: EventBasicInfoExpandableCardProps) {
  const [isExpanded, setIsExpanded] = useState(!title);
  const isFilled = Boolean(title.trim());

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
          <div className="flex items-center justify-between">
            <CardTitle className="text-base font-semibold">
              Thông tin cơ bản
            </CardTitle>
            {isFilled && !isExpanded && (
              <Badge variant="outline" className="font-normal">
                {category}
              </Badge>
            )}
          </div>

          {!isExpanded && (
            <div>
              {isFilled ? (
                <div className="space-y-0.5">
                  <p className="text-sm font-medium text-foreground">{title}</p>
                  {summary && (
                    <p className="text-xs text-muted-foreground line-clamp-1">
                      {summary}
                    </p>
                  )}
                </div>
              ) : (
                <p className="text-xs text-muted-foreground italic">
                  Chưa có thông tin — Nhấn để thiết lập tên sự kiện, danh mục và
                  mô tả ngắn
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
          {/* Tên sự kiện */}
          <div className="space-y-2">
            <Label htmlFor="basic-event-title">
              Tên sự kiện <span className="text-destructive">*</span>
            </Label>
            <Input
              id="basic-event-title"
              placeholder="Ví dụ: Đêm Nhạc Live Acoustic Mùa Thu 2026"
              value={title}
              onChange={(e) => onChange({ title: e.target.value })}
              required
            />
          </div>

          {/* Danh mục */}
          <div className="space-y-2">
            <Label htmlFor="basic-event-category">
              Danh mục sự kiện <span className="text-destructive">*</span>
            </Label>
            <Select
              value={category}
              onValueChange={(val) => val && onChange({ category: val })}
            >
              <SelectTrigger id="basic-event-category" className="w-full">
                <SelectValue placeholder="Chọn danh mục sự kiện" />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  {eventCategories.map((cat) => (
                    <SelectItem key={cat} value={cat}>
                      {cat}
                    </SelectItem>
                  ))}
                </SelectGroup>
              </SelectContent>
            </Select>
          </div>

          {/* Mô tả ngắn */}
          <div className="space-y-2">
            <Label htmlFor="basic-event-summary">Mô tả ngắn</Label>
            <Textarea
              id="basic-event-summary"
              placeholder="Tóm tắt súc tích nội dung chính trong 1-2 câu để thu hút khán giả..."
              rows={2}
              value={summary}
              onChange={(e) => onChange({ summary: e.target.value })}
            />
          </div>
        </CardContent>
      )}
    </Card>
  );
}
