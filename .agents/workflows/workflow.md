---
description:
---

# QUY TRÌNH KỶ LUẬT TOÀN DỰ ÁN (PROJECT-WIDE ENTERPRISE WORKFLOW)

Tài liệu này là **Khung Làm Việc Chuẩn Mực Bắt Buộc (Standard Operating Procedure)** áp dụng nhất quán trên **toàn bộ dự án Ticket Booking Web** (tất cả 6 phân hệ lớn: Public Marketplace, Booking & Checkout, Customer Portal, Organizer Portal, Realtime Operations & Check-in, và System/Admin Portal).

Mọi lập trình viên và Mentor AI đều phải tuân thủ nghiêm ngặt từng bước mà **không cần người dùng phải nhắc nhở**.

---

## I. ĐIỀU KHOẢN TIÊN QUYẾT: BẮT BUỘC DÙNG TOOL ĐỌC 3 FILE RULES (STEP 0)

Mentor AI **KHÔNG ĐƯỢC PHÉP DỰA VÀO TRÍ NHỚ HOẶC PHỎNG ĐOÁN**. Trước khi bắt tay vào phân tích, thiết kế kiến trúc hay cung cấp code cho bất kỳ tác vụ nào trong toàn dự án, Mentor **BẮT BUỘC PHẢI GỌI TOOL `view_file` ĐỂ ĐỌC TRỰC TIẾP** 3 file quy chuẩn sau và tóm tắt ngắn để User biết và xác nhận đã do:

1. 📖 **`AGENTS.md` (Thư mục gốc):**
2. 📖 **`.agents/rules/gemini.md`:**
3. 📖 **`.agents/rules/project-standards.md`:**

> ⚠️ **Quy tắc cưỡng chế:** Nếu trong phiên làm việc Mentor chưa gọi tool đọc đủ 3 file rule trên, User có toàn quyền dừng phiên làm việc và yêu cầu đọc lại từ đầu.

---

## II. QUY CHUẨN COMPONENT & GIẢI MÃ "ZERO HTML CHAY" KHI CÀI THƯ VIỆN NGOÀI

Một vấn đề cốt lõi trong kiến trúc Frontend: **"Nếu cài thư viện bên thứ ba về mà không nằm trong `@/components/ui/` thì quy tắc 'Zero HTML Chay' được áp dụng thế nào?"**

### 1. Bản chất đích thực của "Zero HTML Chay" (Anti-Adhoc Native Elements)

- **Ý nghĩa:** "Zero HTML Chay" sinh ra để tiêu diệt thói quen viết thẻ native nguyên thủy (`<button>`, `<input>`, `<select>`, `<table>`, `<dialog>`) kèm theo một mớ class Tailwind chắp vá tùy tiện để "chữa cháy". Việc làm tắt này gây hậu quả nghiêm trọng: phá vỡ Design System, vỡ Dark Mode, mất focus-visible, mất bàn phím điều hướng (A11y) và tạo ra lỗi Hydration Mismatch.
- **Phân biệt rõ ràng:** Quy tắc này **KHÔNG CẤM** các thẻ cấu trúc ngữ nghĩa HTML5 chuẩn SEO (`<section>`, `<article>`, `<header>`, `<footer>`, `<main>`, `<nav>`, `<aside>`, `<time>`, `<figure>`, `<address>`) — những thẻ này được khuyến khích sử dụng đúng chuẩn W3C!

### 2. Thứ bậc 4 Tầng & Nguyên lý Adapter Pattern cho Thư viện bên thứ ba

Khi một tính năng trong toàn dự án cần các công cụ ngoài, hệ thống phân định xử lý theo **4 tầng rõ ràng**:

```
┌────────────────────────────────────────────────────────────────────────┐
│ TẦNG 1: Core Design System & UI Adapters (@/components/ui/)             │
│   - Primitives: Button, Input, Select, Dialog, Card, Tabs, Table...     │
│   - Adapters bọc thư viện ngoài: chart.tsx (Recharts),                 │
│     carousel.tsx (Embla), calendar.tsx (DayPicker), command.tsx (cmdk) │
└───────────────────────────────────┬────────────────────────────────────┘
                                    │
┌───────────────────────────────────▼────────────────────────────────────┐
│ TẦNG 2: Thư viện Headless (TanStack Table, React Hook Form, Dnd-Kit)   │
│   - Chỉ quản lý state/logic logic, KHÔNG có UI riêng.                   │
│   - BẮT BUỘC: Render UI 100% bằng component từ Tầng 1 (@/components/ui)│
│     (Ví dụ: TanStack Table PHẢI render qua <Table>, <TableRow> Shadcn) │
└───────────────────────────────────┬────────────────────────────────────┘
                                    │
┌───────────────────────────────────▼────────────────────────────────────┐
│ TẦNG 3: Thư viện Canvas / Hardware / Visual SDKs (QR, Maps, Stripe...) │
│   - Yêu cầu thẻ đặc thù (<video> camera, <canvas> QR, <svg> sơ đồ ghế). │
│   - BẮT BUỘC: Đóng gói thành Shared Component (@/components/shared/)    │
│     Phần vỏ dùng CSS tokens hệ thống; Toàn bộ nút/control dùng Tầng 1.  │
└───────────────────────────────────┬────────────────────────────────────┘
                                    │
┌───────────────────────────────────▼────────────────────────────────────┐
│ TẦNG 4: Layout & Shared Domain Components (@/components/layout & shared)│
│   - Container (gióng hàng dọc đồng bộ), Logo, SiteHeader, SiteFooter,   │
│     EventCard dùng chung, MetricCard, PageHeader...                    │
└────────────────────────────────────────────────────────────────────────┘
```

#### Chi tiết áp dụng thực tế cho 3 nhóm Thư viện bên ngoài:

1. **Nhóm A — Thư viện Headless (như `@tanstack/react-table`, `react-hook-form`, `@dnd-kit`, `nuqs`):**
   - Thư viện này hoàn toàn tách biệt logic khỏi UI.
   - **Quy tắc bắt buộc:** Giao diện hiển thị **100% phải sử dụng các components từ `@/components/ui/`**.
   - _Ví dụ:_ Dùng `@tanstack/react-table` thì khi render bảng phải dùng `<Table>`, `<TableHeader>`, `<TableRow>`, `<TableCell>` từ `@/components/ui/table`. Tuyệt đối không tự viết thẻ `<table>` hay `<td>` chay.

2. **Nhóm B — Thư viện UI Đóng gói sẵn cần đồng bộ Theme (như `recharts`, `react-day-picker`, `cmdk`, `sonner`, `embla-carousel-react`):**
   - **Quy tắc bắt buộc (Adapter Pattern):** Bọc thư viện đó thành một component adapter nằm trực tiếp trong thư mục `@/components/ui/` (đây chính là cách Shadcn UI hoạt động: `chart.tsx`, `calendar.tsx`, `carousel.tsx`, `command.tsx`).
   - Nhờ đó, toàn bộ mã nguồn của dự án chỉ cần `import ... from "@/components/ui/..."`, vừa đảm bảo đóng gói, vừa kế thừa 100% tokens màu sắc HSL, font chữ và chế độ Dark Mode của hệ thống.

3. **Nhóm C — Thư viện Hardware / Camera / Canvas / SDK chuyên biệt (như `html5-qrcode` quét vé QR, Mapbox/Leaflet sơ đồ sân vận động, Tiptap rich-text editor, Stripe Elements):**
   - Các thư viện này bắt buộc phải can thiệp trực tiếp vào DOM thấp (`<video>`, `<canvas>`, `<svg>`, hoặc iframe nhúng).
   - **Quy tắc bắt buộc:**
     - Đóng gói toàn bộ logic vào một component chuyên trách trong `@/components/shared/` (ví dụ: `src/components/shared/ticket-qr-scanner.tsx`).
     - Cho phép render thẻ nguyên thủy bắt buộc (`<video>`, `<canvas>`) nhưng phải kèm theo lifecycle quản lý bộ nhớ nghiêm ngặt (`cleanup stream`, `stop camera` khi component unmount để tránh rò rỉ bộ nhớ/battery).
     - Tất cả các nút bấm tương tác xung quanh (Nút Bật flash, Đổi camera, Nút Thử lại, Nút Đóng) **BẮT BUỘC dùng `<Button>` và `<Select>` từ `@/components/ui/`**.
     - Khung viền và vỏ bọc ngoài cùng bắt buộc dùng semantic tokens Tailwind v4 (`bg-card`, `border-border`, `rounded-xl`).

---

## III. QUY TRÌNH 5 BƯỚC TRIỂN KHAI CHO MỌI MODULE TRONG TOÀN DỰ ÁN

```
[ BƯỚC 0: DÙNG TOOL ĐỌC ĐỦ 3 FILE RULES (AGENTS.md + .agents/rules/) ]
                                ▼
[ BƯỚC 1: KHẢO SÁT MÃ NGUỒN THỰC TẾ & KIỂM TOÁN DEPENDENCIES ]
                                ▼
[ BƯỚC 2: PHẢN BIỆN PHẠM VI — LỌC BỎ 100% RÂU RIA & GIMMICK ]
                                ▼
[ BƯỚC 3: PHÂN RÃ MODULAR (TỐI ĐA < 150 - 200 DÒNG/FILE) ]
                                ▼
[ BƯỚC 4: PRE-FLIGHT AUDIT CHECKLIST (6 TIÊU CHÍ SẮT) ]
                                ▼
[ BƯỚC 5: BÀN GIAO TỪNG BƯỚC & NGHIỆM THU LINT (0 ERROR, 0 WARNING) ]
```

### Bước 0: Mở đọc trực tiếp 3 File Rule (Mandatory Step 0)

- Dùng tool `view_file` mở `AGENTS.md`.
- Dùng tool `view_file` mở `.agents/rules/gemini.md`.
- Dùng tool `view_file` mở `.agents/rules/project-standards.md`.
- Xác định rõ các ràng buộc kiến trúc áp dụng trực tiếp cho tác vụ hiện tại.

### Bước 1: Khảo sát mã nguồn thực tế & Kiểm toán Thư viện (Inspection Phase)

- Dùng tool `view_file` mở file schema/mock data liên quan trong `src/data/` để lấy đúng kiểu TypeScript thực tế.
- Kiểm tra `package.json` và `@/components/ui/` để xác định đã có đủ công cụ ở Tầng 1 và Tầng 2 chưa.
- Nếu thiếu: Hướng dẫn User cài đặt bằng lệnh CLI chính thức (`npx shadcn@latest add ...` hoặc `npm install ...`).

### Bước 2: Phản biện phạm vi & Triệt tiêu tính năng thừa (Scope & Anti-Bloat)

- Đặt câu hỏi bản chất nghiệp vụ: _"Người dùng ở màn hình này thực sự cần làm gì để hoàn thành mục tiêu nhanh nhất và rõ ràng nhất?"_
- **Cắt bỏ toàn bộ râu ria:** Không tự ý vẽ thêm Live Preview lặp lại, không nhồi nhét FAQs/khảo sát hay các hiệu ứng phức tạp khi User chưa yêu cầu.
- Thống nhất giải pháp tối giản, thanh lịch với User trước khi cung cấp code.

### Bước 3: Phân rã Modular (Anti-Monolith Discipline)

- **Tuyệt đối cấm file > 200 dòng.**
- Tách bạch vai trò:
  - `page.tsx`: Chỉ làm Nhạc trưởng (Container, quản lý state tổng và submit handlers).
  - Các Cards/Sections con: Độc lập trong `@/components/sections/[module]/`, nhận props và trả callbacks.

### Bước 4: Tự kiểm toán Pre-flight trước khi xuất code (Pre-flight Audit)

Mentor phải tự kiểm tra 6 tiêu chuẩn trước khi đưa ra bất kỳ đoạn code nào:

1. [ ] **Zero Unused Imports:** Từng icon `lucide-react`, từng type hay hook đều phải có mặt và được dùng trong code. Không để sót biến thừa làm bẩn terminal linter.
2. [ ] **Component Hierarchy Compliance:** Tuân thủ đúng 4 tầng component. Không dùng thẻ HTML chay khi đã có component Shadcn hoặc Thư viện bên thứ ba.
3. [ ] **Zero CVA Over-styling:** Tôn trọng CVA defaults (`variant`, `size`). Không tự tiện ghi đè kích thước (`h-*`, `px-*`, `py-*`), cỡ chữ, hay màu hover.
4. [ ] **Zero Interactive Nesting:** Không lồng `<Link><Button>` hay `<Button><Link>`.
5. [ ] **Grouping Context Compliance:** Luôn bọc `<SelectItem>` trong `<SelectGroup>`, `<DropdownMenuItem>` trong `<DropdownMenuGroup>`, và các context bắt buộc của thư viện bên thứ ba.
6. [ ] **Token CSS Ngữ nghĩa:** 100% dùng token Tailwind v4 (`bg-card`, `bg-muted`, `text-muted-foreground`, `border-border`).

### Bước 5: Bàn giao từng file & Kiểm định Linter (Handoff & Gatekeeping)

- Cung cấp mã nguồn từng file một kèm giải thích lý do thiết kế ("Why").
- Hướng dẫn User lưu file và chạy `npm run lint`.
- Đảm bảo mã thoát là `0` (Zero errors, Zero warnings) trước khi chuyển sang file tiếp theo.

---

## IV. BẢNG ĐỐI CHIẾU HÀNH VI SAI PHẠM & HÀNH VI CHUẨN MỰC TRÊN TOÀN HỆ THỐNG

| Vấn đề                         | Hành vi Sai phạm                                                                                   | Chuẩn mực Toàn Dự án                                                                                                 |
| :----------------------------- | :------------------------------------------------------------------------------------------------- | :------------------------------------------------------------------------------------------------------------------- |
| **Quy tắc Rules**              | Không mở đọc 3 file rule, trả lời theo quán tính                                                   | Dùng `view_file` mở đọc trực tiếp `AGENTS.md` và `.agents/rules/` trước khi trả lời                                  |
| **Thẻ HTML vs Thư viện ngoài** | Tự gõ `<button>`, `<input>`, `<table>` với class chắp vá; hoặc cấm thư viện ngoài một cách máy móc | Áp dụng Mô hình 4 Tầng & Adapter Pattern: Tầng 1 Shadcn + Tầng 2 Headless render bằng Shadcn + Tầng 3 Shared Adapter |
| **Phạm vi tính năng**          | Tự ý vẽ Live Preview, Form khảo sát, FAQs rườm rà                                                  | Layout gọn gàng (`max-w-3xl`), tập trung 100% vào nghiệp vụ cốt lõi, không gimmick                                   |
| **Kích thước File**            | Viết file dài 300 - 500 dòng dồn hết logic vào `page.tsx`                                          | Cắt nhỏ thành các Component con < 150 - 200 dòng, phân chia rõ ràng trách nhiệm                                      |
| **Import & Types**             | Để lại icon và biến thừa không dùng trong code                                                     | Tự soát từng dòng import, chạy `npm run lint` đạt 0 lỗi 0 cảnh báo                                                   |
| **Link & Button**              | Lồng `<Link><Button>` hoặc ngược lại                                                               | Dùng `<Link className={buttonVariants(...)}>` hoặc `<Button onClick={...}>` riêng biệt                               |
