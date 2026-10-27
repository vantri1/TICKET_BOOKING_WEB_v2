"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import { Plus, Trash2 } from "lucide-react";

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

interface EventFaqCardProps {
  faqs: FaqItem[];
  onChange: (faqs: FaqItem[]) => void;
}

export function EventFaqCard({ faqs, onChange }: EventFaqCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const isFilled = faqs.length > 0 && Boolean(faqs[0]?.question.trim());

  const handleAddFaq = () => {
    const newItem: FaqItem = {
      id: `faq-${Date.now()}`,
      question: "",
      answer: "",
    };
    onChange([...faqs, newItem]);
  };

  const handleUpdateFaq = (id: string, fields: Partial<FaqItem>) => {
    const updated = faqs.map((f) => (f.id === id ? { ...f, ...fields } : f));
    onChange(updated);
  };

  const handleRemoveFaq = (id: string) => {
    onChange(faqs.filter((f) => f.id !== id));
  };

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
            Câu hỏi thường gặp (FAQ)
          </CardTitle>

          {!isExpanded && (
            <div>
              {isFilled ? (
                <p className="text-xs text-muted-foreground">
                  Đã thêm {faqs.length} câu hỏi giải đáp cho người tham dự
                </p>
              ) : (
                <p className="text-xs text-muted-foreground italic">
                  Chưa có câu hỏi — Nhấn để thêm câu hỏi và giải đáp thắc mắc cho khán giả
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
          {faqs.length === 0 ? (
            <div className="text-center py-4 border border-dashed border-border rounded-lg bg-muted/10 space-y-2">
              <p className="text-xs text-muted-foreground">
                Chưa có câu hỏi nào. Giúp khán giả hiểu rõ hơn bằng cách thêm các câu hỏi thường gặp.
              </p>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={handleAddFaq}
              >
                <Plus />
                <span>Thêm câu hỏi đầu tiên</span>
              </Button>
            </div>
          ) : (
            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <div
                  key={faq.id}
                  className="space-y-3 p-3.5 rounded-lg border border-border/70 bg-card/50 relative"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-muted-foreground">
                      Câu hỏi #{index + 1}
                    </span>
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon-sm"
                      aria-label="Xóa câu hỏi"
                      onClick={() => handleRemoveFaq(faq.id)}
                      className="text-muted-foreground hover:text-destructive"
                    >
                      <Trash2 className="size-3.5" />
                    </Button>
                  </div>

                  <div className="space-y-1.5">
                    <Label htmlFor={`faq-q-${faq.id}`} className="text-xs">
                      Câu hỏi
                    </Label>
                    <Input
                      id={`faq-q-${faq.id}`}
                      placeholder="Ví dụ: Sự kiện có bãi đỗ xe ô tô không?"
                      value={faq.question}
                      onChange={(e) =>
                        handleUpdateFaq(faq.id, { question: e.target.value })
                      }
                    />
                  </div>

                  <div className="space-y-1.5">
                    <Label htmlFor={`faq-a-${faq.id}`} className="text-xs">
                      Câu trả lời
                    </Label>
                    <Textarea
                      id={`faq-a-${faq.id}`}
                      placeholder="Ví dụ: Có, nhà hát có bãi đỗ xe ngầm miễn phí cho khách mua vé VIP..."
                      rows={2}
                      value={faq.answer}
                      onChange={(e) =>
                        handleUpdateFaq(faq.id, { answer: e.target.value })
                      }
                    />
                  </div>
                </div>
              ))}

              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={handleAddFaq}
                className="w-full"
              >
                <Plus />
                <span>Thêm câu hỏi khác</span>
              </Button>
            </div>
          )}
        </CardContent>
      )}
    </Card>
  );
}
