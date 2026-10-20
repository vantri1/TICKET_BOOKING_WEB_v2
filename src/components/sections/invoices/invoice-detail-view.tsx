"use client";

import Link from "next/link";
import { ArrowLeft, Printer, ShieldCheck, CheckCircle2 } from "lucide-react";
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
        </div>
      </div>

      {/* 2. Tờ Hóa Đơn Điện Tử Giá Trị Gia Tăng (Tờ A4 Phẳng - Không bo góc, Không đổ bóng) */}
      <article className="relative overflow-hidden rounded-none border border-border bg-card p-6 sm:p-10 md:p-14 print:border-none print:p-0">
        {/* Phần đầu pháp nhân */}
        <header className="flex flex-col justify-between gap-6 border-b border-border pb-6 md:flex-row md:items-start">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2">
              <span className="text-xl font-bold uppercase tracking-wider text-foreground">
                TICKETLUXE
              </span>
              <span className="rounded-none bg-foreground px-2 py-0.5 text-[10px] font-bold uppercase tracking-widest text-background">
                TÀI CHÍNH VAT
              </span>
            </div>
            <p className="max-w-md text-xs text-muted-foreground leading-relaxed">
              Bản thể hiện hóa đơn điện tử khởi tạo từ hệ thống tập trung
              TicketLuxe theo Thông tư 78/2021/TT-BTC của Bộ Tài chính.
            </p>
          </div>

          {/* Box metadata thuế (Bao gồm đầy đủ Mẫu số, Số HĐ, Mã tra cứu và Mã CQT) */}
          <div className="min-w-70 border border-border bg-muted/30 p-3.5 text-xs space-y-1 text-right">
            <div className="flex justify-between gap-4">
              <span className="text-muted-foreground">Mẫu số - Ký hiệu:</span>
              <span className="font-semibold text-foreground">1C24TLX</span>
            </div>
            <div className="flex justify-between gap-4">
              <span className="text-muted-foreground">Số hóa đơn:</span>
              <span className="font-mono font-bold text-foreground">
                {order.invoiceNumber}
              </span>
            </div>
            <div className="flex justify-between gap-4">
              <span className="text-muted-foreground">Mã CQT cấp:</span>
              <span className="font-mono font-semibold text-foreground">
                {order.taxAuthorityCode}
              </span>
            </div>
            <div className="flex justify-between gap-4">
              <span className="text-muted-foreground">Mã tra cứu bí mật:</span>
              <span className="font-mono font-semibold text-foreground">
                {order.lookupCode}
              </span>
            </div>
          </div>
        </header>

        {/* Tiêu đề chính thức của Hóa đơn */}
        <div className="py-6 text-center">
          <span className="block text-xs uppercase tracking-[0.25em] text-muted-foreground font-semibold mb-1">
            HỆ THỐNG HOÁ ĐƠN ĐIỆN TỬ HỢP CHUẨN
          </span>
          <h1 className="text-2xl sm:text-3xl font-bold uppercase tracking-tight text-foreground">
            HÓA ĐƠN GIÁ TRỊ GIA TĂNG
          </h1>
          <p className="text-xs uppercase tracking-wider text-muted-foreground mt-0.5">
            (VAT INVOICE - ĐIỆN TỬ)
          </p>
          <div className="mt-2 flex flex-wrap items-center justify-center gap-2 text-xs text-muted-foreground">
            <span>
              Ngày lập:{" "}
              <strong className="text-foreground">{order.purchaseDate}</strong>
            </span>
            <span>•</span>
            <span>
              Mã định danh đơn:{" "}
              <strong className="font-mono text-foreground font-semibold">
                #{order.orderNumber}
              </strong>
            </span>
          </div>

          <div className="mt-3 inline-flex items-center gap-1.5 border border-border bg-muted/40 px-4 py-1 text-xs font-semibold uppercase tracking-wider text-foreground">
            <CheckCircle2 className="size-3.5 text-foreground" />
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
        <div className="grid grid-cols-1 gap-6 border border-border bg-muted/20 p-5 md:grid-cols-2 text-xs">
          {/* Bên bán */}
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="size-1.5 rounded-full bg-foreground" />
              <h2 className="font-bold uppercase tracking-wider text-muted-foreground text-[11px]">
                Đơn vị phát hành & Bán hàng (Seller)
              </h2>
            </div>
            <p className="font-bold text-foreground text-sm">
              CÔNG TY CỔ PHẦN TICKETLUXE VIỆT NAM
            </p>
            <div className="space-y-1 text-muted-foreground">
              <p>
                Mã số thuế:{" "}
                <span className="font-mono font-semibold text-foreground">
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
                <span className="font-mono text-foreground">
                  1903 8888 688688 — Techcombank
                </span>
              </p>
            </div>
          </div>

          {/* Bên mua */}
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="size-1.5 rounded-full bg-foreground" />
              <h2 className="font-bold uppercase tracking-wider text-muted-foreground text-[11px]">
                Khách hàng & Đơn vị mua (Buyer)
              </h2>
            </div>
            <p className="font-bold text-foreground text-sm">
              {order.billingCustomer.company || order.billingCustomer.name}
            </p>
            <div className="space-y-1 text-muted-foreground">
              <p>
                Người mua hàng:{" "}
                <span className="font-medium text-foreground">
                  {order.billingCustomer.name}
                </span>
              </p>
              {order.billingCustomer.taxId && (
                <p>
                  Mã số thuế:{" "}
                  <span className="font-mono font-semibold text-foreground">
                    {order.billingCustomer.taxId}
                  </span>
                </p>
              )}
              <p>Địa chỉ: {order.billingCustomer.address || "Việt Nam"}</p>
              <p>
                Hình thức thanh toán:{" "}
                <span className="text-foreground font-medium">
                  {order.paymentMethod}
                </span>
              </p>
              <p>
                Email nhận HĐ:{" "}
                <span className="text-foreground">
                  {order.billingCustomer.email}
                </span>
              </p>
            </div>
          </div>
        </div>

        {/* Bảng chi tiết dịch vụ & Hạng vé (Khắc phục lỗi tràn ngang) */}
        <div className="py-6 overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow className="hover:bg-transparent bg-muted/40">
                <TableHead className="w-12 text-center text-xs">STT</TableHead>
                <TableHead className="text-xs whitespace-normal">
                  Tên dịch vụ, hàng hóa & Quyền lợi
                </TableHead>
                <TableHead className="w-14 text-center text-xs">ĐVT</TableHead>
                <TableHead className="w-14 text-center text-xs">SL</TableHead>
                <TableHead className="w-28 text-right text-xs">
                  Đơn giá
                </TableHead>
                <TableHead className="w-32 text-right text-xs">
                  Thành tiền
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {order.items.map((item, idx) => (
                <TableRow key={idx}>
                  <TableCell className="text-center font-mono text-xs text-muted-foreground">
                    0{idx + 1}
                  </TableCell>
                  <TableCell className="text-xs whitespace-normal">
                    <p className="font-semibold text-foreground">
                      Vé tham dự: {order.eventTitle}
                    </p>
                    <p className="text-muted-foreground text-[11px] mt-0.5">
                      Hạng vé:{" "}
                      <span className="font-medium text-foreground">
                        {item.tierName}
                      </span>{" "}
                      • {order.venue}, suất diễn 20:00 14.10.2026
                    </p>
                  </TableCell>
                  <TableCell className="text-center text-xs text-muted-foreground">
                    Vé
                  </TableCell>
                  <TableCell className="text-center font-mono text-xs font-semibold text-foreground">
                    {item.quantity}
                  </TableCell>
                  <TableCell className="text-right font-mono text-xs text-muted-foreground">
                    {item.unitPrice}
                  </TableCell>
                  <TableCell className="text-right font-mono text-xs font-bold text-foreground">
                    {item.amount}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>

        {/* Căn cứ pháp lý & Bảng tổng kết số tiền */}
        <div className="grid grid-cols-1 gap-6 border-t border-border pt-6 lg:grid-cols-12 text-xs">
          {/* Căn cứ pháp lý */}
          <div className="space-y-3 lg:col-span-7">
            <div className="border border-border bg-muted/20 p-3.5 space-y-1.5">
              <span className="font-bold uppercase tracking-wider text-foreground text-[11px]">
                Căn cứ pháp lý & Chính sách thuế áp dụng
              </span>
              <p className="text-muted-foreground leading-relaxed">
                Áp dụng thuế suất GTGT 8% căn cứ theo Nghị quyết số
                110/2023/QH15 và Nghị định số 94/2023/NĐ-CP của Chính phủ về
                chính sách giảm thuế giá trị gia tăng đối với nhóm hoạt động văn
                hóa, nghệ thuật và biểu diễn.
              </p>
            </div>

            <div className="border border-border bg-muted/10 p-3.5">
              <span className="text-muted-foreground block mb-0.5">
                Số tiền viết bằng chữ:
              </span>
              <p className="font-semibold italic text-foreground text-sm">
                “{order.inWords}”
              </p>
            </div>
          </div>

          {/* Bảng tính tổng tiền */}
          <div className="border border-border bg-muted/30 p-4 space-y-2.5 lg:col-span-5">
            <div className="flex justify-between text-muted-foreground">
              <span>Cộng tiền dịch vụ:</span>
              <span className="font-mono font-medium text-foreground">
                {order.subtotal}
              </span>
            </div>
            <div className="flex justify-between text-muted-foreground">
              <span>Thuế suất GTGT (8%):</span>
              <span className="font-mono font-medium text-foreground">
                {order.vatAmount}
              </span>
            </div>
            <div className="flex justify-between text-muted-foreground">
              <span>Phí dịch vụ thanh toán:</span>
              <span className="font-mono font-medium text-foreground">0 ₫</span>
            </div>
            <Separator className="my-2" />
            <div className="flex justify-between text-base font-bold text-foreground">
              <span>Tổng thanh toán:</span>
              <span className="text-foreground">{order.totalAmount}</span>
            </div>
          </div>
        </div>

        {/* Khung Chữ ký số điện tử (Digital Signature Verification) */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 border border-border bg-muted/20 p-4 text-xs">
          <div className="flex items-center gap-3">
            <div className="flex size-9 items-center justify-center rounded-none bg-foreground text-background">
              <ShieldCheck className="size-5" />
            </div>
            <div>
              <p className="font-bold text-foreground">
                Ký bởi: CÔNG TY CỔ PHẦN TICKETLUXE VIỆT NAM
              </p>
              <p className="text-muted-foreground text-[11px]">
                Ngày ký: {order.purchaseDate} • Chứng thư số hợp lệ (TicketLuxe
                CA)
              </p>
            </div>
          </div>
          <span className="font-mono text-[11px] text-muted-foreground">
            Hóa đơn điện tử có giá trị pháp lý theo Luật Giao dịch điện tử.
          </span>
        </div>
      </article>
    </div>
  );
}
