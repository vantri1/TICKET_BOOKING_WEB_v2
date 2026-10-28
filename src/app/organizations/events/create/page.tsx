"use client";

import { useState } from "react";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { EventBannerCard } from "@/components/sections/organizations/events/create/event-banner-card";
import { EventBasicInfoExpandableCard } from "@/components/sections/organizations/events/create/event-basic-info-expandable-card";
import { EventDateTimeLocationExpandableCard } from "@/components/sections/organizations/events/create/event-datetime-location-expandable-card";
import { EventDescriptionCard } from "@/components/sections/organizations/events/create/event-description-card";
import {
  EventFaqCard,
  type FaqItem,
} from "@/components/sections/organizations/events/create/event-faq-card";
import { eventCategories } from "@/data/organization-events";

export default function CreateEventGeneralPage() {
  const [formData, setFormData] = useState({
    title: "",
    category: eventCategories[0] || "Âm nhạc",
    summary: "",
    banner: "",
    startDate: "2026-11-20",
    startTime: "19:00",
    endDate: "2026-11-20",
    endTime: "22:00",
    isOnline: false,
    venueName: "",
    address: "",
    city: "TP. Hồ Chí Minh",
    onlineLink: "",
    description: "",
    faqs: [] as FaqItem[],
  });

  const updateFormData = (fields: Partial<typeof formData>) => {
    setFormData((prev) => ({ ...prev, ...fields }));
  };

  return (
    <div className="space-y-6">
      {/* 1. Header trang */}
      <div className="space-y-1">
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
          Thông tin sự kiện
        </h1>
        <p className="text-xs sm:text-sm text-muted-foreground">
          Cung cấp các thông tin cơ bản, thời gian, địa điểm và nội dung chương
          trình.
        </p>
      </div>

      {/* 2. Ảnh bìa sự kiện ở đầu trang */}
      <EventBannerCard
        banner={formData.banner}
        onChange={(banner) => updateFormData({ banner })}
      />

      {/* 3. Danh sách các khối thẻ mở rộng khi tương tác */}
      <div className="space-y-4">
        {/* Thông tin cơ bản & mô tả ngắn */}
        <EventBasicInfoExpandableCard
          title={formData.title}
          category={formData.category}
          summary={formData.summary}
          onChange={updateFormData}
        />

        {/* Thời gian & Địa điểm (2 cột) */}
        <EventDateTimeLocationExpandableCard
          startDate={formData.startDate}
          startTime={formData.startTime}
          endDate={formData.endDate}
          endTime={formData.endTime}
          isOnline={formData.isOnline}
          venueName={formData.venueName}
          address={formData.address}
          city={formData.city}
          onlineLink={formData.onlineLink}
          onChange={updateFormData}
        />

        {/* Mô tả chi tiết sự kiện */}
        <EventDescriptionCard
          description={formData.description}
          onChange={(description) => updateFormData({ description })}
        />

        {/* Câu hỏi thường gặp */}
        <EventFaqCard
          faqs={formData.faqs}
          onChange={(faqs) => updateFormData({ faqs })}
        />
      </div>

      {/* 4. Nút chuyển tiếp (Luồng cuộn trang tự nhiên, không có chân trang giả) */}
      <div className="flex justify-end pt-2">
        <Link
          href="/organizations/events/create/tickets"
          className={buttonVariants()}
        >
          Lưu & Tiếp tục
        </Link>
      </div>
    </div>
  );
}
