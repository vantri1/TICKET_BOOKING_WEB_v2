"use client";

import { useState } from "react";
import Link from "next/link";
import { Check, CheckCircle2, Copy, ExternalLink } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button, buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

interface PublishSuccessDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  eventTitle: string;
  eventSlug: string;
}

export function PublishSuccessDialog({
  open,
  onOpenChange,
  eventTitle,
  eventSlug,
}: PublishSuccessDialogProps) {
  const [copied, setCopied] = useState(false);
  const publicUrl = `https://ticketluxe.vn/events/${eventSlug}`;

  const handleCopyLink = () => {
    navigator.clipboard.writeText(publicUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader className="text-center sm:text-center items-center">
          <div className="size-12 rounded-full bg-emerald-500/10 flex items-center justify-center text-emerald-500 mb-2">
            <CheckCircle2 className="size-6" />
          </div>
          <DialogTitle className="text-xl font-bold text-foreground">
            Sự kiện đã xuất bản thành công!
          </DialogTitle>
          <DialogDescription className="text-xs sm:text-sm text-muted-foreground mt-1">
            Sự kiện <strong className="text-foreground">{eventTitle}</strong> đã
            chính thức mở bán vé trên hệ thống TicketLuxe.
          </DialogDescription>
        </DialogHeader>

        {/* Khối chia sẻ liên kết sự kiện */}
        <div className="space-y-1.5 py-2">
          <p className="text-xs font-medium text-muted-foreground">
            Liên kết sự kiện trực tuyến
          </p>
          <div className="flex items-center gap-2">
            <Input
              value={publicUrl}
              readOnly
              className="text-xs font-mono bg-muted/30 select-all"
            />
            <Button
              type="button"
              variant="outline"
              size="icon"
              onClick={handleCopyLink}
              aria-label={copied ? "Đã sao chép liên kết" : "Sao chép liên kết"}
              className="shrink-0"
            >
              {copied ? (
                <Check className="size-4 text-emerald-500" />
              ) : (
                <Copy className="size-4" />
              )}
            </Button>
          </div>
        </div>

        <DialogFooter className="flex-col sm:flex-row gap-2 pt-2 border-t border-border/70">
          <Link
            href="/events/preview"
            target="_blank"
            className={cn(
              buttonVariants({ variant: "outline" }),
              "w-full sm:w-auto text-xs gap-1.5",
            )}
          >
            <span>Xem trang sự kiện</span>
            <ExternalLink className="size-3.5" />
          </Link>
          <Button
            nativeButton={false}
            render={<Link href="/organizations/events" />}
            className="w-full sm:w-auto text-xs font-semibold"
          >
            Quản lý danh sách sự kiện
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
