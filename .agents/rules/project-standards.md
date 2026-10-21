---
trigger: always_on
description: Bộ quy chuẩn kiến trúc toàn diện cho dự án Ticket Booking Web (Layout, Shadcn/Base-UI, Tailwind v4, SEO/GEO, Performance, Clean Code)
---

# BỘ QUY CHUẨN KIẾN TRÚC TOÀN DIỆN (TICKET BOOKING WEB)

## I. KIẾN TRÚC BỐ CỤC (LAYOUT ARCHITECTURE)

1. **Mô hình "Section — Container — Grid" (Separation of Concerns):**
   - **Thẻ `<section className="w-full py-12 md:py-16" aria-labelledby="...">`:**
     - Quản lý **chiều dọc** (spacing) và **màu nền tràn màn hình (full-bleed 100vw)**.
     - Tuyệt đối không gắn `max-w-7xl` hay padding ngang trực tiếp vào `<section>`.
   - **Thẻ `<Container>` (`src/components/layout/container.tsx`):**
     - Quản lý **chiều ngang và căn giữa lề trang** (`mx-auto w-full max-w-7xl px-4 md:px-8 lg:px-10`).
     - Dùng kiểu type alias: `type ContainerProps = React.ComponentProps<"div">;` (không dùng empty interface để tránh lỗi ESLint `@typescript-eslint/no-empty-object-type`).
2. **Gióng hàng dọc tăm tắp (Vertical Alignment):**
   - `SiteHeader`, `SiteFooter`, `HeroSection`, `CategoriesSection`, `FeaturedEventsSection`... đều bắt buộc dùng chung `<Container>`.
   - Giúp Logo, tiêu đề, thẻ vé, lưới danh mục và cột footer thẳng tắp một đường gióng đứng.

---

## II. QUY CHUẨN COMPONENT SHADCN UI & BASE UI

1. **Quy tắc Button vs Link (Polymorphism):**
   - Dự án sử dụng `@base-ui/react/button`, **KHÔNG có thuộc tính `asChild`**.
   - **Cấm kỵ Interactive Nesting:** Tuyệt đối không bọc `<Link><Button>` hoặc `<Button><Link>` (vi phạm HTML5: Interactive element không được lồng nhau, gây lỗi Hydration Mismatch và nuốt sự kiện click).
   - **Thực hiện hành động nội trang** (Submit form, mở Dialog, bật tắt): Dùng component `<Button>`.
   - **Điều hướng chuyển trang (Navigation):** Dùng trực tiếp thẻ `<Link>` và gắn class qua hàm `buttonVariants({ variant, size })`.
2. **Bảo toàn tỉ lệ và kích thước CTA:**
   - Khi thiết kế cần nút to bản nổi bật (CTA), kết hợp `buttonVariants` với class kích thước của bạn thông qua `cn()`:
     `className={cn(buttonVariants({ variant: "secondary" }), "w-full px-6 py-6 font-bold md:w-auto")}`.
   - Không tự ý ép về `size="lg"` mặc định nếu làm nút bị teo nhỏ và lệch khỏi thiết kế UI ban đầu.
3. **Khi nào dùng `<Card>` vs `<article>`:**
   - **Dùng `<Card>`:** Cho các khối có nền, viền và padding rõ rệt (hộp đếm ngược Countdown, hộp thống kê, thẻ vé có border).
   - **Dùng `<article>`:** Cho các khối sự kiện dạng **Image Overlay** (ảnh phủ toàn bộ, chữ đè lên gradient). Tránh việc bọc `<Card>` rồi phải viết class override (`p-0 border-none rounded-2xl`).
4. **Đường nét đứt trên `<Separator>`:**
   - `<Separator>` vẽ đường kẻ bằng `bg-border h-px`.
   - Muốn nét đứt (dashed), bắt buộc phải tắt màu nền:
     `<Separator className="my-3 border-t border-dashed border-border/50 bg-transparent" />`.
5. **Chuẩn mực Class Hygiene & Chống ô nhiễm CSS (Zero Class Duplication):**
   - **Tôn trọng CVA Defaults:** Tuyệt đối không truyền các class trùng lặp mà component gốc đã định nghĩa sẵn qua CVA:
     - Trên `<Button>`: Không truyền `cursor-pointer`, `inline-flex`, `items-center`, `justify-center`, `rounded-full`, `transition-all`.
     - Trên `<Input>` và `<SelectTrigger>`: Không truyền `text-sm`, `shadow-none`, `bg-transparent` (trừ khi cần tiền tố `dark:bg-transparent` để ghi đè độ đặc hiệu CSS của Dark Mode).
     - Trên `<SelectContent>`, Popover, Dialog: Để component gốc tự quản lý `bg-popover`, `shadow-md`, `rounded-lg`; không ghi đè class màu sắc ad-hoc.
   - **Tận dụng Props trước `className`:** Ưu tiên tối đa việc dùng `variant` và `size` (`variant="outline"`, `size="sm"`). Chỉ dùng `className` cho việc định vị bố cục cục bộ (`w-full`, `shrink-0`) hoặc khi bắt buộc phải tước bỏ style trong một khối hợp nhất (như Input không viền trong Unified Capsule).

---

6. **Nói không với hiệu ứng đồ chơi & Gimmick giả lập (No Toy Gimmicks):**
   - Tuyệt đối không tự sáng tác các hiệu ứng quét laser (scanline), thanh đếm lùi giật cục hay hình khối cắt khoét méo mó.
   - Luôn bám sát thiết kế chuẩn mực của các sản phẩm thực tế lớn (Stripe, Eventbrite, Apple Wallet): Tối giản, thanh lịch, minh bạch dữ liệu và tập trung vào trải nghiệm người dùng thực.
7. **Kỷ luật Bóng đổ (Shadow Hygiene) & Phân biệt `border` vs `ring`:**
   - **Không đổ bóng tùy tiện:** Tuyệt đối không gắn các class `shadow-*` (`shadow-sm`, `shadow-md`) ad-hoc lên từng phần tử con nếu Design System không yêu cầu.
   - **Phân biệt rạch ròi `border` và `ring`:**
     - Dùng `border` cho cấu trúc khung tĩnh của layout.
     - Dùng `ring` cho trạng thái tương tác Focus / Trợ năng bàn phím (`focus-visible:ring-2`).
     - Không truyền `ring-1` đè lên component đã có sẵn `border` hoặc ring nội bộ (như `<Card>`) để tránh ô nhiễm CSS và viền bị nhòe.
8. **Ưu tiên Component Shadcn Tuyệt đối (Strict Shadcn-First Policy):**
   - Tuyệt đối không tự ý viết các thẻ HTML/CSS chay thủ công để "chữa cháy" (như tự viết `<button role="tab">` thay cho Tabs, hay tự làm popup modal/drawer/radio giả) khi Shadcn UI đã có sẵn component tương ứng trong registry.
   - Bất cứ khi nào một tính năng cần đến thành phần UI (Tabs, Dialog, RadioGroup, Popover, Dropdown...), phản xạ bắt buộc đầu tiên là hướng dẫn cài đặt ngay component chính thống từ Shadcn CLI (`npx shadcn@latest add [component]`).

---

## III. QUY CHUẨN TAILWIND CSS V4 & DARK MODE

1. **Ghi đè thuộc tính Dark Mode (CSS Specificity):**
   - Khi ghi đè component gốc đã có variant `dark:` (như `<Input>` và `<SelectTrigger>` có `dark:bg-input/30`), bắt buộc phải dùng tiền tố `dark:` để đè:
     `className="... bg-transparent dark:bg-transparent ..."`.
2. **Chuẩn hóa cú pháp Tailwind v4:**
   - Dùng `bg-linear-to-*` thay thế cho cú pháp cũ `bg-gradient-to-*`.
   - Ưu tiên dùng các token kích thước có sẵn của v4: `h-125` (500px), `h-150` (600px), `min-w-40` (160px), `min-w-45` (180px) thay vì dùng arbitrary values `h-[500px]`, `min-w-[180px]`.
3. **Tách biệt CSS Modules:**
   - `globals.css`: Chứa Design tokens, Shadcn theme variables, `@layer base`.
   - `src/styles/effects.css`: Chứa `@theme inline` (keyframes & animations `float-hero`, `marquee-left/right`) và `@layer utilities` (`.mask-horizontal`, `.text-mask-*`).

---

## IV. TIÊU CHUẨN SEO, GEO & ACCESSIBILITY (LIGHTHOUSE 100/100)

1. **Cây Tiêu đề (Heading Hierarchy - Không nhảy cóc):**
   - `<h1>`: Duy nhất 1 thẻ trên toàn trang tại `HeroSection`.
   - `<h2>`: Tiêu đề chính của từng section (`CategoriesSection`, `FeaturedEventsSection`, `FaqSection`...).
   - `<h3>`: Tên của các sự kiện / item con bên trong section (cả sự kiện chính lẫn sự kiện phụ đều là `h3`, không nhảy cóc `h4`).
   - Các chi tiết trang trí / đồ họa (như chữ "ONE WAY" trên vé nổi) dùng thẻ `<p>` hoặc `<div>`, không dùng thẻ `h*`.
2. **Kích hoạt Landmark WAI-ARIA:**
   - Mọi `<section>` đều phải có `aria-labelledby="[id-tiêu-đề]"` trỏ tới thẻ tiêu đề (`h1` hoặc `h2`) tương ứng bên trong để trình duyệt nhận diện vai trò `role="region"`.
   - Mọi nút icon và đường link dạng ảnh đều phải có thuộc tính `aria-label` mô tả rõ ràng hành động.
3. **Semantic Date & Form:**
   - Thời gian luôn dùng thẻ `<time dateTime="[ISO-8601]">`.
   - Form tìm kiếm phải hỗ trợ Progressive Enhancement: có `action="/events" method="GET"`, `<Input name="q">` và `<Select name="city">`.
4. **Tổ chức Dữ liệu Tĩnh (Data Separation):**
   - Mọi dữ liệu văn bản, danh sách danh mục, sự kiện nổi bật, logo đối tác đều được tách riêng vào `src/data/home.ts` kèm TypeScript interface chặt chẽ.

---

## V. TỐI ƯU HIỆU NĂNG (CORE WEB VITALS) & NEXT.JS RUNTIME

1. **Quy tắc vàng về `priority` trên `<Image>`:**
   - **DUY NHẤT 1 ảnh** trên toàn trang được mang thuộc tính `priority` (chính là ảnh đại diện LCP ở Hero Section).
   - Tất cả ảnh ở các section bên dưới (Below the fold) bắt buộc để chế độ Lazy Load mặc định của Next.js (không gắn `priority`) để tránh nghẽn băng thông mạng.
   - Luôn khai báo đầy đủ `fill`, `sizes` và `className="object-cover"`.
2. **Triệt tiêu lỗi Hydration Mismatch:**
   - Luôn duy trì `suppressHydrationWarning` trên cả 2 thẻ `<html>` và `<body>` trong `src/app/layout.tsx` để chặn các cảnh báo rác do Extension của người dùng (ColorZilla, Grammarly, Google Translate...) tự ý tiêm DOM attributes.
3. **Quy trình nghiệm thu (Quality Gate):**
   - Luôn chạy `npm run lint` sau mỗi section, đảm bảo mã thoát `0` (Zero errors, Zero warnings) trước khi chuyển sang tính năng mới.

---

## VI. TIÊU CHUẨN COMMENT & CODE HYGIENE (ENTERPRISE-GRADE CODEBASE)

1. **Tuyệt đối cấm Dead Code (No Commented-out Code):**
   - Nghiêm cấm để lại các đoạn code cũ bị comment vô hiệu hóa (`{/* <div ...> */}` hoặc `// const x = ...`) trong mã nguồn sản phẩm. Mọi lịch sử và phiên bản đã được Git quản lý. Nếu không dùng thì xóa sạch hoàn toàn.
2. **Nguyên tắc "Why, not What" (Bản chất nghiệp vụ thay vì diễn giải việc hiển nhiên):**
   - Tuyệt đối không viết comment tầm thường (trivial comments) mô tả lại những gì tên hàm hay cú pháp code đã thể hiện rõ ràng (ví dụ: `// Nút bấm`, `// Lấy id`, `// Hiển thị ảnh`).
   - Chỉ comment khi cần giải thích lý do xử lý logic phức tạp, quyết định kiến trúc, xử lý ngoại lệ, workaround cho bug của thư viện hoặc ràng buộc nghiệp vụ đặc thù (Business Constraints).
3. **Chuẩn hóa phân định cấu trúc (Structural Sectioning):**
   - Chỉ dùng comment ngắn gọn, chuyên nghiệp để phân chia các khối layout hoặc phân đoạn logic lớn cấp cao (ví dụ: `{/* 1. Header & Status */}`, `{/* 2. Order Breakdown */}`), không lạm dụng comment vụn vặt từng dòng.
4. **Chuẩn mực JSDoc / TSDoc cho Utility & Custom Hooks:**
   - Các hàm tính toán tài chính, helper logic hoặc custom hooks bắt buộc dùng cú pháp TSDoc chuẩn mực: giải thích mục đích, `@param`, `@returns` và các edge cases cần lưu ý.
