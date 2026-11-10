"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Calendar, Clock } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button, buttonVariants } from "@/components/ui/button";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { PublishSuccessDialog } from "@/components/sections/organizations/events/create/publish/publish-success-dialog";

export default function CreateEventPublishPage() {
  const router = useRouter();
  const [visibility, setVisibility] = useState<"public" | "private">("public");
  const [publishTiming, setPublishTiming] = useState<"now" | "scheduled">("now");
  const [scheduleDate, setScheduleDate] = useState("2026-11-20");
  const [scheduleTime, setScheduleTime] = useState("09:00");
  const [isPublishing, setIsPublishing] = useState(false);
  const [isSavingDraft, setIsSavingDraft] = useState(false);
  const [isSuccessOpen, setIsSuccessOpen] = useState(false);

  const eventTitle = "Đêm Nhạc Acoustic Mùa Thu 2026";
  const eventSlug = "dem-nhac-acoustic-mua-thu-2026";

  const handlePublish = async () => {
    setIsPublishing(true);
    await new Promise((resolve) => setTimeout(resolve, 800));
    setIsPublishing(false);
    setIsSuccessOpen(true);
  };

  const handleSaveDraft = async () => {
    setIsSavingDraft(true);
    await new Promise((resolve) => setTimeout(resolve, 500));
    setIsSavingDraft(false);
    router.push("/organizations/events");
  };

  return (
    <div className="space-y-6">
      {/* 1. Header trang */}
      <div className="space-y-1">
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
          Xuất bản sự kiện
        </h1>
        <p className="text-xs sm:text-sm text-muted-foreground">
          Chọn quyền riêng tư và thời điểm mở bán vé cho sự kiện của bạn.
        </p>
      </div>

      {/* 2. Danh sách các khối thiết lập */}
      <div className="space-y-4">
        {/* Khối 1: Quyền riêng tư */}
        <Card>
          <CardHeader className="py-4">
            <div className="flex flex-col gap-1">
              <CardTitle className="text-base font-semibold text-foreground">
                Ai có thể xem sự kiện của bạn?
              </CardTitle>
              <p className="text-xs text-muted-foreground">
                Quyền riêng tư quyết định cách khán giả tìm thấy và truy cập trang sự kiện
              </p>
            </div>
          </CardHeader>
          <CardContent className="pt-1 pb-5">
            <RadioGroup
              value={visibility}
              onValueChange={(val) => setVisibility(val as "public" | "private")}
              className="gap-3"
            >
              {/* Lựa chọn 1: Công khai (Public) */}
              <div
                onClick={() => setVisibility("public")}
                className={cn(
                  "flex items-start gap-3 p-4 rounded-xl border transition-colors cursor-pointer",
                  visibility === "public"
                    ? "border-primary/50 bg-primary/5 ring-1 ring-primary/20"
                    : "border-border hover:bg-muted/30"
                )}
              >
                <RadioGroupItem value="public" id="visibility-public" className="mt-0.5" />
                <Label
                  htmlFor="visibility-public"
                  className="space-y-1 cursor-pointer flex-col items-start block"
                >
                  <span className="text-sm font-semibold text-foreground block">
                    Công khai (Public)
                  </span>
                  <p className="text-xs text-muted-foreground font-normal leading-relaxed">
                    Sự kiện sẽ được chia sẻ trên trang khám phá TicketLuxe và hiển
                    thị trên kết quả tìm kiếm của các công cụ tìm kiếm (Google, AI Search).
                  </p>
                </Label>
              </div>

              {/* Lựa chọn 2: Riêng tư (Private) */}
              <div
                onClick={() => setVisibility("private")}
                className={cn(
                  "flex items-start gap-3 p-4 rounded-xl border transition-colors cursor-pointer",
                  visibility === "private"
                    ? "border-primary/50 bg-primary/5 ring-1 ring-primary/20"
                    : "border-border hover:bg-muted/30"
                )}
              >
                <RadioGroupItem value="private" id="visibility-private" className="mt-0.5" />
                <Label
                  htmlFor="visibility-private"
                  className="space-y-1 cursor-pointer flex-col items-start block"
                >
                  <span className="text-sm font-semibold text-foreground block">
                    Riêng tư (Private)
                  </span>
                  <p className="text-xs text-muted-foreground font-normal leading-relaxed">
                    Chỉ những người nhận được liên kết trực tiếp hoặc mã mời mới
                    có thể xem thông tin và mua vé cho sự kiện này.
                  </p>
                </Label>
              </div>
            </RadioGroup>
          </CardContent>
        </Card>

        {/* Khối 2: Thời điểm xuất bản */}
        <Card>
          <CardHeader className="py-4">
            <div className="flex flex-col gap-1">
              <CardTitle className="text-base font-semibold text-foreground">
                Khi nào bạn muốn xuất bản sự kiện?
              </CardTitle>
              <p className="text-xs text-muted-foreground">
                Thiết lập thời điểm sự kiện bắt đầu được mở bán vé cho khán giả
              </p>
            </div>
          </CardHeader>
          <CardContent className="pt-1 pb-5">
            <RadioGroup
              value={publishTiming}
              onValueChange={(val) => setPublishTiming(val as "now" | "scheduled")}
              className="gap-3"
            >
              {/* Lựa chọn 1: Xuất bản ngay */}
              <div
                onClick={() => setPublishTiming("now")}
                className={cn(
                  "flex items-start gap-3 p-4 rounded-xl border transition-colors cursor-pointer",
                  publishTiming === "now"
                    ? "border-primary/50 bg-primary/5 ring-1 ring-primary/20"
                    : "border-border hover:bg-muted/30"
                )}
              >
                <RadioGroupItem value="now" id="timing-now" className="mt-0.5" />
                <Label
                  htmlFor="timing-now"
                  className="space-y-1 cursor-pointer flex-col items-start block"
                >
                  <span className="text-sm font-semibold text-foreground block">
                    Xuất bản ngay bây giờ
                  </span>
                  <p className="text-xs text-muted-foreground font-normal leading-relaxed">
                    Sự kiện sẽ được kích hoạt và mở bán vé ngay sau khi bạn nhấn nút xuất bản.
                  </p>
                </Label>
              </div>

              {/* Lựa chọn 2: Lên lịch xuất bản sau */}
              <div
                onClick={() => setPublishTiming("scheduled")}
                className={cn(
                  "space-y-3 p-4 rounded-xl border transition-colors cursor-pointer",
                  publishTiming === "scheduled"
                    ? "border-primary/50 bg-primary/5 ring-1 ring-primary/20"
                    : "border-border hover:bg-muted/30"
                )}
              >
                <div className="flex items-start gap-3">
                  <RadioGroupItem
                    value="scheduled"
                    id="timing-scheduled"
                    className="mt-0.5"
                  />
                  <Label
                    htmlFor="timing-scheduled"
                    className="space-y-1 cursor-pointer flex-col items-start block"
                  >
                    <span className="text-sm font-semibold text-foreground block">
                      Lên lịch xuất bản sau
                    </span>
                    <p className="text-xs text-muted-foreground font-normal leading-relaxed">
                      Sự kiện sẽ được lưu ở trạng thái chờ và tự động mở bán vé vào đúng thời điểm bạn chỉ định.
                    </p>
                  </Label>
                </div>

                {publishTiming === "scheduled" && (
                  <div
                    className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-3 border-t border-border/70 cursor-default"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <div className="space-y-1.5">
                      <Label
                        htmlFor="schedule-date"
                        className="text-xs text-muted-foreground"
                      >
                        Ngày mở bán
                      </Label>
                      <div className="relative">
                        <Calendar className="absolute left-2.5 top-1/2 -translate-y-1/2 size-4 text-muted-foreground pointer-events-none" />
                        <Input
                          id="schedule-date"
                          type="date"
                          className="pl-8"
                          value={scheduleDate}
                          onChange={(e) => setScheduleDate(e.target.value)}
                        />
                      </div>
                    </div>
                    <div className="space-y-1.5">
                      <Label
                        htmlFor="schedule-time"
                        className="text-xs text-muted-foreground"
                      >
                        Giờ mở bán
                      </Label>
                      <div className="relative">
                        <Clock className="absolute left-2.5 top-1/2 -translate-y-1/2 size-4 text-muted-foreground pointer-events-none" />
                        <Input
                          id="schedule-time"
                          type="time"
                          className="pl-8"
                          value={scheduleTime}
                          onChange={(e) => setScheduleTime(e.target.value)}
                        />
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </RadioGroup>
          </CardContent>
        </Card>
      </div>

      {/* 3. Chân trang điều hướng luồng Wizard (Đồng bộ 100% với Step 1 & Step 2) */}
      <div className="flex items-center justify-between pt-4 border-t border-border/70">
        <Link
          href="/organizations/events/create/tickets"
          className={buttonVariants({ variant: "outline" })}
        >
          Quay lại
        </Link>

        <div className="flex items-center gap-3">
          <Button
            type="button"
            variant="outline"
            onClick={handleSaveDraft}
            disabled={isSavingDraft || isPublishing}
          >
            {isSavingDraft ? "Đang lưu..." : "Lưu bản nháp"}
          </Button>

          <Button
            type="button"
            onClick={handlePublish}
            disabled={isPublishing || isSavingDraft}
          >
            {isPublishing ? "Đang xuất bản..." : "Xuất bản sự kiện"}
          </Button>
        </div>
      </div>

      {/* 4. Modal chúc mừng xuất bản thành công */}
      <PublishSuccessDialog
        open={isSuccessOpen}
        onOpenChange={setIsSuccessOpen}
        eventTitle={eventTitle}
        eventSlug={eventSlug}
      />
    </div>
  );
}
