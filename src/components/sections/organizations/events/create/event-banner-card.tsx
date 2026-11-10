"use client";

import { useRef } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Camera, RotateCcw } from "lucide-react";

const DEFAULT_BANNER =
  "https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?w=1600&auto=format&fit=crop&q=80";

interface EventBannerCardProps {
  banner: string;
  onChange: (banner: string) => void;
}

export function EventBannerCard({ banner, onChange }: EventBannerCardProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const activeBanner = banner || DEFAULT_BANNER;
  const isCustomBanner = Boolean(banner);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const previewUrl = URL.createObjectURL(file);
      onChange(previewUrl);
    }
  };

  return (
    <div className="group relative aspect-video w-full overflow-hidden rounded-xl border border-border bg-muted transition-colors hover:ring-1 hover:ring-foreground/25">
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={handleFileChange}
      />

      {/* Ảnh nền hiển thị mọi lúc (ảnh tùy chỉnh hoặc ảnh mặc định sân khấu) */}
      <Image
        src={activeBanner}
        alt="Ảnh bìa sự kiện"
        fill
        sizes="(max-width: 1200px) 100vw, 1000px"
        className="object-cover"
        priority
      />

      {/* Lớp phủ gradient màu đen tăng độ tương phản cho nút bấm và nhãn */}
      <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/25 to-transparent" />

      {/* Góc điều khiển trên ảnh */}
      <div className="absolute bottom-4 right-4 flex items-center gap-2">
        {isCustomBanner && (
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => onChange("")}
            className="backdrop-blur-md bg-background/85 hover:bg-background"
          >
            <RotateCcw />
            <span>Ảnh mặc định</span>
          </Button>
        )}
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={() => fileInputRef.current?.click()}
          className="backdrop-blur-md bg-background/90 hover:bg-background"
        >
          <Camera />
          <span>{isCustomBanner ? "Đổi ảnh bìa" : "Tải ảnh bìa (16:9)"}</span>
        </Button>
      </div>

      {/* Nhãn trạng thái góc trái */}
      <div className="absolute top-4 left-4">
        <span className="text-xs px-2.5 py-1 rounded-md bg-black/60 backdrop-blur-md text-white/90 font-medium select-none ring-1 ring-white/15">
          {isCustomBanner ? "Ảnh tùy chỉnh" : "Ảnh bìa mặc định"}
        </span>
      </div>
    </div>
  );
}
