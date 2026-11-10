"use client";

import { useSearchParams, useRouter } from "next/navigation";
import { useState, useMemo, Suspense } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { Container } from "@/components/layout/container";
import { getEventById } from "@/data/events";
import { CheckoutTimerBanner } from "@/components/sections/checkout/checkout-timer-banner";
import {
  CheckoutOrderSummary,
  type SelectedTicketItem,
} from "@/components/sections/checkout/checkout-order-summary";
import {
  CheckoutPaymentForm,
  type CustomerFormData,
  type PaymentMethod,
} from "@/components/sections/checkout/checkout-payment-form";

function CheckoutContent() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const eventId = searchParams.get("eventId") || "monsoon-music-fest-2024";
  const event =
    getEventById(eventId) || getEventById("monsoon-music-fest-2024")!;

  // Lấy số lượng vé từ URL search params
  const standardQty = parseInt(searchParams.get("standard") || "0", 10);
  const vipQty = parseInt(searchParams.get("vip") || "0", 10);
  const vvipQty = parseInt(searchParams.get("vvip") || "0", 10);

  // Danh sách vé đã chọn
  const selectedTickets: SelectedTicketItem[] = useMemo(() => {
    const list: SelectedTicketItem[] = [];
    if (standardQty > 0) {
      list.push({
        id: "standard",
        name: "Phổ thông",
        price: 1200000,
        quantity: standardQty,
      });
    }
    if (vipQty > 0) {
      list.push({ id: "vip", name: "VIP", price: 2500000, quantity: vipQty });
    }
    if (vvipQty > 0) {
      list.push({
        id: "vvip",
        name: "VVIP Lounge",
        price: 5000000,
        quantity: vvipQty,
      });
    }
    // Fallback nếu khách vào thẳng trang checkout mà chưa chọn vé từ trước
    if (list.length === 0) {
      list.push({
        id: "standard",
        name: "Phổ thông",
        price: 1200000,
        quantity: 1,
      });
    }
    return list;
  }, [standardQty, vipQty, vvipQty]);

  // Form State
  const [formData, setFormData] = useState<CustomerFormData>({
    fullName: "",
    email: "",
    phone: "",
    agreeTerms: true,
  });

  const [selectedPayment, setSelectedPayment] =
    useState<PaymentMethod>("vietqr");
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [isExpired, setIsExpired] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleUpdateFormData = (data: Partial<CustomerFormData>) => {
    setFormData((prev) => ({ ...prev, ...data }));
    // Xóa lỗi khi người dùng bắt đầu gõ lại
    setFormErrors((prev) => {
      const next = { ...prev };
      Object.keys(data).forEach((key) => delete next[key]);
      return next;
    });
  };

  // Validate form trước khi thanh toán
  const validateForm = () => {
    const errors: Record<string, string> = {};
    if (!formData.fullName.trim()) errors.fullName = "Vui lòng nhập họ và tên";
    if (!formData.email.trim()) errors.email = "Vui lòng nhập địa chỉ email";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email))
      errors.email = "Email không hợp lệ";
    if (!formData.phone.trim())
      errors.phone = "Vui lòng nhập số điện thoại liên hệ";
    if (!formData.agreeTerms)
      errors.agreeTerms = "Bạn cần đồng ý với điều khoản dịch vụ";
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  // Xử lý nộp đơn hàng
  const handleSubmitPayment = () => {
    if (isExpired) {
      router.push(`/checkout/failed?eventId=${event.id}&reason=timeout`);
      return;
    }

    if (!validateForm()) {
      window.scrollTo({ top: 300, behavior: "smooth" });
      return;
    }

    setIsSubmitting(true);

    // Xử lý đơn hàng trong 1.5s rồi chuyển mượt sang trang Xác nhận đơn hàng
    setTimeout(() => {
      setIsSubmitting(false);
      const orderCode = `TB-${Math.floor(100000 + Math.random() * 900000)}`;

      const totalPaid = selectedTickets.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0,
      );

      const params = new URLSearchParams({
        eventId: event.id,
        orderId: orderCode,
        name: formData.fullName,
        email: formData.email,
        phone: formData.phone,
        payment: selectedPayment,
        total: totalPaid.toString(),
        standard: standardQty.toString(),
        vip: vipQty.toString(),
        vvip: vvipQty.toString(),
      });

      router.push(`/checkout/success?${params.toString()}`);
    }, 1500);
  };

  return (
    <section
      className="w-full py-8 md:py-12"
      aria-labelledby="checkout-page-title"
    >
      <Container>
        {/* Tiêu đề chính h1 cho WAI-ARIA Landmark & Heading Hierarchy */}
        <h1 id="checkout-page-title" className="sr-only">
          Thanh toán vé sự kiện {event.title}
        </h1>

        {/* Nút quay lại */}
        <div className="mb-6">
          <Link
            href={`/events/${event.id}`}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="size-4" />
            <span>Quay lại chi tiết sự kiện</span>
          </Link>
        </div>

        {/* Thanh đếm ngược giữ vé 10 phút */}
        <div className="mb-8">
          <CheckoutTimerBanner
            initialSeconds={600}
            onExpire={() => setIsExpired(true)}
          />
        </div>

        {/* Bố cục 2 cột chuẩn Enterprise */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Cột trái (7/12): Form thông tin & Cổng thanh toán */}
          <CheckoutPaymentForm
            formData={formData}
            onChangeFormData={handleUpdateFormData}
            selectedPayment={selectedPayment}
            onSelectPayment={setSelectedPayment}
            formErrors={formErrors}
          />

          {/* Cột phải (5/12 Sticky): Tóm tắt đơn hàng & Nút thanh toán */}
          <CheckoutOrderSummary
            event={event}
            selectedTickets={selectedTickets}
            isExpired={isExpired}
            isSubmitting={isSubmitting}
            onSubmitPayment={handleSubmitPayment}
          />
        </div>
      </Container>
    </section>
  );
}

export default function CheckoutPage() {
  return (
    <Suspense
      fallback={
        <div className="py-20 text-center font-medium">
          Đang tải trang thanh toán...
        </div>
      }
    >
      <CheckoutContent />
    </Suspense>
  );
}
