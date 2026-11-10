"use client";

import { useState } from "react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { cn } from "@/lib/utils";
import { Calendar, Clock, MapPin, Video } from "lucide-react";

interface EventDateTimeLocationExpandableCardProps {
  startDate: string;
  startTime: string;
  endDate: string;
  endTime: string;
  isOnline: boolean;
  venueName: string;
  address: string;
  city: string;
  onlineLink: string;
  onChange: (fields: Partial<{
    startDate: string;
    startTime: string;
    endDate: string;
    endTime: string;
    isOnline: boolean;
    venueName: string;
    address: string;
    city: string;
    onlineLink: string;
  }>) => void;
}

export function EventDateTimeLocationExpandableCard({
  startDate,
  startTime,
  endDate,
  endTime,
  isOnline,
  venueName,
  address,
  city,
  onlineLink,
  onChange,
}: EventDateTimeLocationExpandableCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const isFilled = Boolean(startDate && startTime);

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
            Thời gian & Địa điểm
          </CardTitle>

          {!isExpanded && (
            <div>
              {isFilled ? (
                <div className="space-y-1 text-xs sm:text-sm text-foreground">
                  <div className="flex items-center gap-2">
                    <span className="font-medium text-foreground">
                      {startTime}, {startDate}
                      {endDate && endTime ? ` — ${endTime}, ${endDate}` : ""}
                    </span>
                  </div>
                  <div className="text-xs text-muted-foreground">
                    {isOnline
                      ? "Sự kiện trực tuyến"
                      : venueName || city
                      ? `${venueName || ""}${venueName && city ? ", " : ""}${city || ""}`
                      : "Chưa chọn địa điểm cụ thể"}
                  </div>
                </div>
              ) : (
                <p className="text-xs text-muted-foreground italic">
                  Chưa có thông tin — Nhấn để chọn thời gian và địa điểm tổ chức
                </p>
              )}
            </div>
          )}
        </div>
      </CardHeader>

      {isExpanded && (
        <CardContent
          className="space-y-6 pt-1 pb-5 cursor-default select-text"
          onClick={(e) => e.stopPropagation()}
        >
          {/* 1. Phần Thời gian */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-foreground">
              Thời gian diễn ra
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Bắt đầu */}
              <div className="space-y-2">
                <Label className="text-xs text-muted-foreground">
                  Bắt đầu <span className="text-destructive">*</span>
                </Label>
                <div className="grid grid-cols-2 gap-2">
                  <div className="relative">
                    <Calendar className="absolute left-2.5 top-1/2 -translate-y-1/2 size-4 text-muted-foreground pointer-events-none" />
                    <Input
                      type="date"
                      className="pl-8"
                      value={startDate}
                      onChange={(e) => onChange({ startDate: e.target.value })}
                      required
                    />
                  </div>
                  <div className="relative">
                    <Clock className="absolute left-2.5 top-1/2 -translate-y-1/2 size-4 text-muted-foreground pointer-events-none" />
                    <Input
                      type="time"
                      className="pl-8"
                      value={startTime}
                      onChange={(e) => onChange({ startTime: e.target.value })}
                      required
                    />
                  </div>
                </div>
              </div>

              {/* Kết thúc */}
              <div className="space-y-2">
                <Label className="text-xs text-muted-foreground">
                  Kết thúc (Tùy chọn)
                </Label>
                <div className="grid grid-cols-2 gap-2">
                  <div className="relative">
                    <Calendar className="absolute left-2.5 top-1/2 -translate-y-1/2 size-4 text-muted-foreground pointer-events-none" />
                    <Input
                      type="date"
                      className="pl-8"
                      value={endDate}
                      onChange={(e) => onChange({ endDate: e.target.value })}
                    />
                  </div>
                  <div className="relative">
                    <Clock className="absolute left-2.5 top-1/2 -translate-y-1/2 size-4 text-muted-foreground pointer-events-none" />
                    <Input
                      type="time"
                      className="pl-8"
                      value={endTime}
                      onChange={(e) => onChange({ endTime: e.target.value })}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 2. Phần Hình thức & Địa điểm (Thay đổi phong cách Tabs bằng Option Cards) */}
          <div className="space-y-4 pt-2 border-t border-border/60">
            <h3 className="text-sm font-semibold text-foreground">
              Hình thức tổ chức
            </h3>

            {/* Bộ chọn phong cách Card tương tác dùng RadioGroup chuẩn */}
            <RadioGroup
              value={isOnline ? "online" : "offline"}
              onValueChange={(val) => onChange({ isOnline: val === "online" })}
              className="grid grid-cols-1 sm:grid-cols-2 gap-3"
            >
              <div
                onClick={() => onChange({ isOnline: false })}
                className={cn(
                  "p-3.5 rounded-lg border transition-all cursor-pointer flex items-center justify-between gap-3",
                  !isOnline
                    ? "border-primary bg-primary/5 text-primary ring-1 ring-primary/20"
                    : "border-border hover:border-primary/40 bg-card text-muted-foreground",
                )}
              >
                <div className="flex items-center gap-3">
                  <MapPin className="size-5 shrink-0" />
                  <div>
                    <Label
                      htmlFor="mode-offline"
                      className="text-sm font-medium text-foreground cursor-pointer block"
                    >
                      Sự kiện trực tiếp
                    </Label>
                    <p className="text-xs text-muted-foreground font-normal">
                      Tổ chức tại địa điểm thực tế
                    </p>
                  </div>
                </div>
                <RadioGroupItem
                  value="offline"
                  id="mode-offline"
                  className="shrink-0"
                />
              </div>

              <div
                onClick={() => onChange({ isOnline: true })}
                className={cn(
                  "p-3.5 rounded-lg border transition-all cursor-pointer flex items-center justify-between gap-3",
                  isOnline
                    ? "border-primary bg-primary/5 text-primary ring-1 ring-primary/20"
                    : "border-border hover:border-primary/40 bg-card text-muted-foreground",
                )}
              >
                <div className="flex items-center gap-3">
                  <Video className="size-5 shrink-0" />
                  <div>
                    <Label
                      htmlFor="mode-online"
                      className="text-sm font-medium text-foreground cursor-pointer block"
                    >
                      Sự kiện trực tuyến
                    </Label>
                    <p className="text-xs text-muted-foreground font-normal">
                      Tham gia qua Zoom, Google Meet...
                    </p>
                  </div>
                </div>
                <RadioGroupItem
                  value="online"
                  id="mode-online"
                  className="shrink-0"
                />
              </div>
            </RadioGroup>

            {/* Form chi tiết tương ứng */}
            {!isOnline ? (
              <div className="space-y-3 pt-1">
                <div className="space-y-2">
                  <Label htmlFor="venue-name">
                    Tên địa điểm / Tòa nhà <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="venue-name"
                    placeholder="Ví dụ: Nhà hát Hòa Bình"
                    value={venueName}
                    onChange={(e) => onChange({ venueName: e.target.value })}
                    required={!isOnline}
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="space-y-2">
                    <Label htmlFor="venue-city">
                      Tỉnh / Thành phố <span className="text-destructive">*</span>
                    </Label>
                    <Input
                      id="venue-city"
                      placeholder="Ví dụ: TP. Hồ Chí Minh"
                      value={city}
                      onChange={(e) => onChange({ city: e.target.value })}
                      required={!isOnline}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="venue-address">Địa chỉ chi tiết</Label>
                    <Input
                      id="venue-address"
                      placeholder="Số nhà, tên đường, phường..."
                      value={address}
                      onChange={(e) => onChange({ address: e.target.value })}
                    />
                  </div>
                </div>
              </div>
            ) : (
              <div className="space-y-2 pt-1">
                <Label htmlFor="online-link">
                  Đường link tham gia (Zoom, Meet, YouTube Live)
                </Label>
                <Input
                  id="online-link"
                  placeholder="https://zoom.us/j/... hoặc https://meet.google.com/..."
                  value={onlineLink}
                  onChange={(e) => onChange({ onlineLink: e.target.value })}
                />
              </div>
            )}
          </div>
        </CardContent>
      )}
    </Card>
  );
}
