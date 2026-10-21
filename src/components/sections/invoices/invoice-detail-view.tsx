"use client";

import Link from "next/link";
import {
  ArrowLeft,
  Printer,
  ShieldCheck,
  CheckCircle2,
  QrCode,
  Shield,
} from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import type { OrderInvoice } from "@/data/user-profile";
import { cn } from "cn";

interface InvoiceDetailViewProps {
  order: OrderInvoice;
}

export function InvoiceDetailView({ order }: InvoiceDetailViewProps) {
  const handlePrint = () => {
    if (typeof window !== "undefined") {
      window.print();
    }
  };

  return (
    <div className="space-y-6">
      {/* 1. Thanh điều hướng & Nút In (Ẩn khi in ấn) */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4 print:hidden">
        <Link
          href="/settings/orders"
          className={cn(
            buttonVariants({ variant: "ghost", size: "sm" }),
            "gap-2 text-muted-foreground hover:text-foreground",
          )}
        >
          <ArrowLeft className="size-4" />
          <span>Trở lại danh sách đơn hàng</span>
        </Link>

        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={handlePrint}
            className="gap-2"
          >
            <Printer className="size-4" />
            <span>In hóa đơn / Lưu PDF</span>
          </Button>
          {order.status === "completed" && (
            <Link
              href="/my-tickets"
              className={cn(
                buttonVariants({ variant: "default", size: "sm" }),
                "gap-1.5 text-xs font-semibold",
              )}
            >
              <QrCode className="size-3.5" />
              <span>Xem vé vào cổng</span>
            </Link>
          )}
        </div>
      </div>

      {/* 2. Tờ Hóa Đơn Điện Tử Giá Trị Gia Tăng (Tờ A4 Phẳng chuẩn mực) */}
      <article className="relative overflow-hidden rounded-none border border-border bg-card p-4 sm:p-8 md:p-12 print:border-none print:bg-white print:p-0 print:text-black">
        {/* Phần đầu pháp nhân */}
        <header className="flex flex-col justify-between gap-6 border-b border-border pb-6 md:flex-row md:items-start print:border-neutral-300">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2">
              <span className="text-xl font-bold uppercase tracking-wider text-foreground print:text-black">
                TICKETLUXE
              </span>
              <span className="rounded-none bg-foreground px-2 py-0.5 text-[10px] font-bold uppercase tracking-widest text-background print:bg-black print:text-white">
                TÀI CHÍNH VAT
              </span>
            </div>
            <p className="max-w-md text-xs text-muted-foreground leading-relaxed print:text-neutral-600">
              Bản thể hiện hóa đơn điện tử khởi tạo từ hệ thống tập trung
              TicketLuxe theo Thông tư 78/2021/TT-BTC của Bộ Tài chính.
            </p>
          </div>

          {/* Box metadata thuế (Bao gồm đầy đủ Mẫu số, Số HĐ, Mã tra cứu và Mã CQT) */}
          <div className="w-full md:w-auto md:min-w-64 border border-border bg-muted/30 p-3.5 text-xs space-y-1 print:border-neutral-300 print:bg-neutral-50">
            <div className="flex justify-between gap-4">
              <span className="text-muted-foreground print:text-neutral-600">
                Mẫu số - Ký hiệu:
              </span>
              <span className="font-semibold text-foreground print:text-black">
                1C24TLX
              </span>
            </div>
            <div className="flex justify-between gap-4">
              <span className="text-muted-foreground print:text-neutral-600">
                Số hóa đơn:
              </span>
              <span className="font-mono font-bold text-foreground print:text-black">
                {order.invoiceNumber}
              </span>
            </div>
            <div className="flex justify-between gap-4">
              <span className="text-muted-foreground print:text-neutral-600">
                Mã CQT cấp:
              </span>
              <span className="font-mono font-semibold text-foreground print:text-black">
                {order.taxAuthorityCode}
              </span>
            </div>
            <div className="flex justify-between gap-4">
              <span className="text-muted-foreground print:text-neutral-600">
                Mã tra cứu:
              </span>
              <span className="font-mono font-semibold text-foreground print:text-black">
                {order.lookupCode}
              </span>
            </div>
          </div>
        </header>

        {/* Tiêu đề chính thức của Hóa đơn */}
        <div className="py-6 text-center">
          <span className="block text-xs uppercase tracking-[0.25em] text-muted-foreground font-semibold mb-1 print:text-neutral-600">
            HỆ THỐNG HOÁ ĐƠN ĐIỆN TỬ HỢP CHUẨN
          </span>
          <h1 className="text-2xl sm:text-3xl font-bold uppercase tracking-tight text-foreground print:text-black">
            HÓA ĐƠN GIÁ TRỊ GIA TĂNG
          </h1>
          <p className="text-xs uppercase tracking-wider text-muted-foreground mt-0.5 print:text-neutral-600">
            (VAT INVOICE - ĐIỆN TỬ)
          </p>
          <div className="mt-2 flex flex-wrap items-center justify-center gap-2 text-xs text-muted-foreground print:text-neutral-700">
            <span>
              Ngày lập:{" "}
              <time
                dateTime={order.purchaseDateIso}
                className="font-semibold text-foreground print:text-black"
              >
                {order.purchaseDate}
              </time>
            </span>
            <span>•</span>
            <span>
              Mã định danh đơn:{" "}
              <strong className="font-mono font-semibold text-foreground print:text-black">
                #{order.orderNumber}
              </strong>
            </span>
          </div>

          <div className="mt-3 inline-flex items-center gap-1.5 border border-border bg-muted/40 px-4 py-1 text-xs font-semibold uppercase tracking-wider text-foreground print:border-neutral-400 print:bg-neutral-100 print:text-black">
            <CheckCircle2 className="size-3.5 text-emerald-600 print:text-black" />
            <span>
              {order.status === "completed"
                ? "ĐÃ THANH TOÁN TOÀN PHẦN (PAID)"
                : order.status === "processing"
                  ? "ĐANG XỬ LÝ THANH TOÁN"
                  : order.status === "refunded"
                    ? "ĐÃ HOÀN TIỀN (REFUNDED)"
                    : "ĐÃ HỦY GIAO DỊCH"}
            </span>
          </div>
        </div>

        {/* Khối thông tin 2 bên: Bên Bán & Bên Mua */}
        <div className="grid grid-cols-1 gap-6 border border-border bg-muted/20 p-4 sm:p-5 md:grid-cols-2 text-xs print:border-neutral-300 print:bg-neutral-50">
          {/* Bên bán */}
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="size-1.5 rounded-full bg-foreground print:bg-black" />
              <h2 className="font-bold uppercase tracking-wider text-muted-foreground text-[11px] print:text-neutral-600">
                Đơn vị phát hành & Bán hàng (Seller)
              </h2>
            </div>
            <p className="font-bold text-foreground text-sm print:text-black">
              CÔNG TY CỔ PHẦN TICKETLUXE VIỆT NAM
            </p>
            <div className="space-y-1 text-muted-foreground print:text-neutral-700">
              <p>
                Mã số thuế:{" "}
                <span className="font-mono font-semibold text-foreground print:text-black">
                  0312345678
                </span>
              </p>
              <p>
                Địa chỉ: Tầng 15, Bitexco Financial Tower, 2 Hải Triều, Q.1,
                TP.HCM
              </p>
              <p>Điện thoại: 1800 8899 • Email: billing@ticketluxe.vn</p>
              <p>
                Tài khoản:{" "}
                <span className="font-mono text-foreground print:text-black">
                  1903 8888 688688 — Techcombank
                </span>
              </p>
            </div>
          </div>

          {/* Bên mua */}
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="size-1.5 rounded-full bg-foreground print:bg-black" />
              <h2 className="font-bold uppercase tracking-wider text-muted-foreground text-[11px] print:text-neutral-600">
                Khách hàng & Đơn vị mua (Buyer)
              </h2>
            </div>
            <p className="font-bold text-foreground text-sm print:text-black">
              {order.billingCustomer.company || order.billingCustomer.name}
            </p>
            <div className="space-y-1 text-muted-foreground print:text-neutral-700">
              <p>
                Người mua hàng:{" "}
                <span className="font-medium text-foreground print:text-black">
                  {order.billingCustomer.name}
                </span>
              </p>
              {order.billingCustomer.taxId && (
                <p>
                  Mã số thuế:{" "}
                  <span className="font-mono font-semibold text-foreground print:text-black">
                    {order.billingCustomer.taxId}
                  </span>
                </p>
              )}
              <p>Địa chỉ: {order.billingCustomer.address || "Việt Nam"}</p>
              <p>
                Hình thức thanh toán:{" "}
                <span className="font-medium text-foreground print:text-black">
                  {order.paymentMethod}
                </span>
              </p>
              <p>
                Email nhận HĐ:{" "}
                <span className="text-foreground print:text-black">
                  {order.billingCustomer.email}
                </span>
              </p>
            </div>
          </div>
        </div>

        {/* Bảng chi tiết dịch vụ & Hạng vé (Có min-width chống vỡ bảng trên mobile) */}
        <div className="py-6">
          <Table className="min-w-135">
            <TableHeader>
              <TableRow className="bg-muted/40 hover:bg-muted/40 print:bg-neutral-100">
                <TableHead className="w-12 text-center text-xs print:text-black">
                  STT
                </TableHead>
                <TableHead className="text-xs print:text-black">
                  Tên dịch vụ, hàng hóa & Quyền lợi
                </TableHead>
                <TableHead className="w-14 text-center text-xs print:text-black">
                  ĐVT
                </TableHead>
                <TableHead className="w-14 text-center text-xs print:text-black">
                  SL
                </TableHead>
                <TableHead className="w-28 text-right text-xs print:text-black">
                  Đơn giá
                </TableHead>
                <TableHead className="w-32 text-right text-xs print:text-black">
                  Thành tiền
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {order.items.map((item, idx) => (
                <TableRow key={idx} className="print:border-neutral-300">
                  <TableCell className="text-center font-mono text-xs text-muted-foreground print:text-neutral-700">
                    0{idx + 1}
                  </TableCell>
                  <TableCell className="text-xs">
                    <p className="font-semibold text-foreground print:text-black">
                      Vé tham dự: {order.eventTitle}
                    </p>
                    <p className="mt-0.5 text-[11px] text-muted-foreground print:text-neutral-600">
                      Hạng vé:{" "}
                      <span className="font-medium text-foreground print:text-black">
                        {item.tierName}
                      </span>{" "}
                      • {order.venue}
                    </p>
                    <p className="text-[11px] text-muted-foreground print:text-neutral-600">
                      Thời gian diễn ra:{" "}
                      <span className="font-medium text-foreground print:text-black">
                        {order.eventDate}
                      </span>
                    </p>
                    {order.privilegeNote && (
                      <p className="mt-1 text-[11px] italic text-muted-foreground print:text-neutral-700">
                        * Ghi chú quyền lợi: {order.privilegeNote}
                      </p>
                    )}
                  </TableCell>
                  <TableCell className="text-center text-xs text-muted-foreground print:text-neutral-700">
                    Vé
                  </TableCell>
                  <TableCell className="text-center font-mono text-xs font-semibold text-foreground print:text-black">
                    {item.quantity}
                  </TableCell>
                  <TableCell className="text-right font-mono text-xs text-muted-foreground print:text-neutral-700">
                    {item.unitPrice}
                  </TableCell>
                  <TableCell className="text-right font-mono text-xs font-bold text-foreground print:text-black">
                    {item.amount}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>

        {/* Căn cứ pháp lý & Bảng tổng kết số tiền */}
        <div className="grid grid-cols-1 gap-6 border-t border-border pt-6 lg:grid-cols-12 text-xs print:border-neutral-300">
          {/* Căn cứ pháp lý */}
          <div className="space-y-3 lg:col-span-7">
            <div className="border border-border bg-muted/20 p-3.5 space-y-1.5 print:border-neutral-300 print:bg-neutral-50">
              <span className="font-bold uppercase tracking-wider text-foreground text-[11px] print:text-black">
                Căn cứ pháp lý & Chính sách thuế áp dụng
              </span>
              <p className="text-muted-foreground leading-relaxed print:text-neutral-700">
                Áp dụng thuế suất GTGT 8% căn cứ theo Nghị quyết số
                110/2023/QH15 và Nghị định số 94/2023/NĐ-CP của Chính phủ về
                chính sách giảm thuế giá trị gia tăng đối với nhóm hoạt động văn
                hóa, nghệ thuật và biểu diễn.
              </p>
            </div>

            <div className="border border-border bg-muted/10 p-3.5 print:border-neutral-300 print:bg-neutral-50">
              <span className="text-muted-foreground block mb-0.5 print:text-neutral-600">
                Số tiền viết bằng chữ:
              </span>
              <p className="font-semibold italic text-foreground text-sm print:text-black">
                “{order.inWords}”
              </p>
            </div>
          </div>

          {/* Bảng tính tổng tiền */}
          <div className="border border-border bg-muted/30 p-4 space-y-2.5 lg:col-span-5 print:border-neutral-300 print:bg-neutral-50">
            <div className="flex justify-between text-muted-foreground print:text-neutral-700">
              <span>Cộng tiền dịch vụ:</span>
              <span className="font-mono font-medium text-foreground print:text-black">
                {order.subtotal}
              </span>
            </div>
            <div className="flex justify-between text-muted-foreground print:text-neutral-700">
              <span>Thuế suất GTGT (8%):</span>
              <span className="font-mono font-medium text-foreground print:text-black">
                {order.vatAmount}
              </span>
            </div>
            <div className="flex justify-between text-muted-foreground print:text-neutral-700">
              <span>Phí dịch vụ thanh toán:</span>
              <span className="font-mono font-medium text-foreground print:text-black">
                0 ₫
              </span>
            </div>
            <Separator className="my-2 print:border-neutral-300" />
            <div className="flex justify-between text-base font-bold text-foreground print:text-black">
              <span>Tổng thanh toán:</span>
              <span>{order.totalAmount}</span>
            </div>
          </div>
        </div>

        {/* 4. Khối Chữ ký số & Xác thực pháp lý 2 bên (Buyer & Seller) */}
        <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2 text-xs">
          {/* Người mua hàng (Buyer) */}
          <div className="flex flex-col justify-between border border-border bg-muted/20 p-4 sm:p-5 print:border-neutral-300 print:bg-neutral-50">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-bold uppercase tracking-wider text-muted-foreground text-[11px] print:text-neutral-700">
                  NGƯỜI MUA HÀNG (BUYER)
                </span>
                <ShieldCheck className="size-4 text-emerald-600 print:text-black" />
              </div>
              <p className="text-muted-foreground leading-relaxed print:text-neutral-700">
                {order.paymentMethod.toLowerCase().includes("thẻ") ||
                order.paymentMethod.toLowerCase().includes("visa")
                  ? "Đã ký xác nhận giao dịch qua giao thức 3D-Secure One-Time Authentication (OTP)."
                  : order.paymentMethod.toLowerCase().includes("vnpay") ||
                      order.paymentMethod.toLowerCase().includes("qr")
                    ? "Đã xác thực giao dịch qua Cổng VNPAY-QR (Smart OTP & Sinh trắc học App Ngân hàng)."
                    : "Đã ký xác nhận giao dịch qua cổng thanh toán bảo mật đa lớp."}
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-border/60 print:border-neutral-300">
              <p className="font-bold text-foreground text-sm print:text-black">
                {order.billingCustomer.name}
              </p>
              <p className="text-muted-foreground text-[11px] print:text-neutral-600">
                Khách hàng định danh VIP Elite
              </p>
            </div>
          </div>

          {/* Người bán hàng (Seller) */}
          <div className="flex flex-col justify-between border border-border bg-muted/20 p-4 sm:p-5 print:border-neutral-300 print:bg-neutral-50">
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <span className="font-bold uppercase tracking-wider text-muted-foreground text-[11px] print:text-neutral-700">
                  NGƯỜI BÁN HÀNG (SELLER)
                </span>
                <Shield className="size-4 text-primary print:text-black" />
              </div>
              <p className="text-muted-foreground print:text-neutral-700">
                Ký điện tử bởi:{" "}
                <strong className="font-bold text-foreground print:text-black">
                  CÔNG TY CỔ PHẦN TICKETLUXE VIỆT NAM
                </strong>
              </p>
              <div className="space-y-0.5 text-[11px] text-muted-foreground print:text-neutral-700">
                <p>Tổ chức chứng thực chữ ký số: Viettel-CA</p>
                <p className="font-mono">
                  Hash: SHA256/8f9b...18374aae (Hợp lệ)
                </p>
                <p>Thời gian ký: {order.purchaseDate} +07:00</p>
              </div>
            </div>
            <div className="mt-3 flex items-center gap-1.5 text-[11px] font-semibold text-emerald-600 dark:text-emerald-400 print:text-black">
              <span className="size-1.5 rounded-full bg-emerald-600 print:bg-black" />
              <span>CHỨNG CHỈ SỐ HỢP CHUẨN TỔNG CỤC THUẾ</span>
            </div>
          </div>
        </div>

        {/* 5. Cổng Tra cứu Hóa đơn Điện tử (QR Code & Portal Verification) */}
        <div className="mt-4 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border border-border bg-muted/20 p-4 sm:p-5 text-xs print:border-neutral-300 print:bg-neutral-50">
          <div className="flex items-center gap-3.5">
            <div className="flex size-14 shrink-0 items-center justify-center rounded-none border border-border bg-background p-2 print:border-neutral-400 print:bg-white">
              <QrCode className="size-full text-foreground print:text-black" />
            </div>
            <div>
              <h3 className="font-bold uppercase tracking-wider text-foreground text-[11px] print:text-black">
                CỔNG TRA CỨU HÓA ĐƠN ĐIỆN TỬ
              </h3>
              <p className="mt-1 text-muted-foreground print:text-neutral-700">
                Quét mã QR hoặc truy cập{" "}
                <span className="font-semibold text-foreground underline underline-offset-2 print:text-black">
                  portal.ticketluxe.vn/tracuu
                </span>{" "}
                với Mã tra cứu:{" "}
                <span className="font-mono font-bold text-primary print:text-black">
                  {order.lookupCode}
                </span>
              </p>
            </div>
          </div>

          <div className="text-left md:text-right text-[11px] text-muted-foreground shrink-0 print:text-neutral-600">
            <p className="font-medium text-foreground print:text-black">
              TicketLuxe Security Protocol v4.2
            </p>
            <p className="mt-0.5">
              Bản in chuyển đổi hợp lệ • {order.purchaseDate.split("—")[0]}
            </p>
          </div>
        </div>
      </article>
    </div>
  );
}
