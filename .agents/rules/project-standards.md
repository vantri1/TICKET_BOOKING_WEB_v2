---
trigger: always_on
description: Bộ quy chuẩn kỹ thuật và kiến trúc toàn diện cho dự án Ticket Booking Web (Architecture, Shadcn/Base-UI, Tailwind Tokens, SEO/GEO, 60fps Performance, Clean Code)
---

# BỘ QUY CHUẨN KIẾN TRÚC & KỸ THUẬT (TICKET BOOKING WEB)

## I. KIẾN TRÚC BỐ CỤC (LAYOUT ARCHITECTURE)

1. **Mô hình "Section — Container — Grid" (Separation of Concerns):**
   - **Thẻ `<section className="w-full py-12 md:py-16" aria-labelledby="...">`:** Quản lý chiều dọc (spacing) và màu nền tràn màn hình (full-bleed 100vw). Tuyệt đối không gắn `max-w-7xl` hay padding ngang trực tiếp vào `<section>`.
   - **Thẻ `<Container>` (`src/components/layout/container.tsx`):** Quản lý chiều ngang và căn giữa lề trang (`mx-auto w-full max-w-7xl px-4 md:px-8 lg:px-10`).
2. **Gióng hàng dọc tăm tắp (Vertical Alignment):**
   - `SiteHeader`, `SiteFooter`, `HeroSection`, `CategoriesSection`, `FeaturedEventsSection`... đều bắt buộc dùng chung `<Container>` để logo, tiêu đề và các khối thẳng tắp một trục đứng.
3. **Phân tách Sub-layout và Nested Layouts:**
   - Các phân hệ quản trị hoặc wizard nhiều bước (`/organizations`, `/events/create`) dùng Sub-layout lồng nhau để giữ thanh Sidebar / Header cố định, tránh re-render khi chuyển trang con.

---

## II. QUY CHUẨN COMPONENT SHADCN UI & BASE UI

1. **Quy tắc Button vs Link (Polymorphism):**
   - Dự án sử dụng `@base-ui/react/button` — hỗ trợ **`render` prop** cho polymorphism (KHÔNG có `asChild`).
   - **CẤM Interactive Nesting:** Tuyệt đối không bọc `<Link><Button>` hoặc `<Button><Link>` (vi phạm chuẩn HTML5, gây lỗi Hydration Mismatch và nuốt sự kiện click).
   - **Hành động nội trang (Submit, Open Modal, Toggle):** Dùng `<Button>`.
   - **Điều hướng chuyển trang (Navigation — đơn giản):** Dùng trực tiếp thẻ `<Link>` và gắn class qua `buttonVariants({ variant, size })`.
   - **Điều hướng có logic phức tạp (Navigation — cần disabled/loading state):** Dùng `<Button render={<Link href="..." />}>` để kế thừa toàn bộ hành vi Button (disabled, focus, aria) lên thẻ Link.
2. **Quy tắc "Zero HTML Chay" & Bảo toàn Thư mục Shadcn UI (`src/components/ui/` là READ-ONLY):**
   - Tuyệt đối KHÔNG viết thẻ HTML native (`<button>`, `<input>`, `<select>`, `<table>`, `<dialog>`) kèm class chắp vá khi hệ thống đã có component trong `@/components/ui/`.
   - **CẤM sửa mã nguồn gốc trong `src/components/ui/`:** Toàn bộ thư mục này do Shadcn CLI quản lý độc quyền. Mọi quy chuẩn thiết kế (Zero Shadow, Class Hygiene, Tokens) chỉ được áp dụng tại tầng ứng dụng (`src/app/`, `src/components/sections/`, `src/components/layout/`).
   - Nếu cần component mới (Tabs, RadioGroup, Popover...): Cài đặt chính thức bằng Shadcn CLI (`npx shadcn@latest add [component]`).
3. **Chuẩn mực Class Hygiene & Tôn trọng Defaults (Zero Over-styling):**
   - Tôn trọng props `variant` và `size`. Tuyệt đối không truyền class trùng lặp mà component gốc đã định nghĩa sẵn:
     - Trên `<Button>` (CVA): Không truyền `cursor-pointer`, `inline-flex`, `items-center`, `justify-center`, `rounded-full`, `transition-all`.
     - Trên `<Input>` (hardcoded): Không truyền `text-sm` (đã có `md:text-sm`), `bg-transparent` (trừ khi cần `dark:bg-transparent` để ghi đè Dark Mode `dark:bg-input/30`).
     - Trên `<SelectTrigger>` (hardcoded): Không truyền `text-sm`, `items-center`, `justify-between`, `rounded-lg`, `bg-transparent` (trừ khi cần `dark:bg-transparent` để ghi đè Dark Mode `dark:bg-input/30`).
4. **Khi nào dùng `<Card>` vs `<article>`:**
   - **Dùng `<Card>`:** Cho các khối có nền, viền và padding rõ rệt (hộp thống kê, thẻ vé có border, hộp đếm ngược).
   - **Dùng `<article>`:** Cho các khối sự kiện dạng **Image Overlay** (ảnh phủ toàn bộ, chữ đè lên gradient). Tránh việc bọc `<Card>` rồi phải viết class override (`p-0 border-none rounded-2xl`).
5. **Kỷ luật Tuyệt đối không Bóng đổ (Strict Zero-Shadow Policy) & Phân biệt `border` vs `ring`:**
   - **Tuyệt đối KHÔNG sử dụng class đổ bóng `shadow-*`** tại tầng ứng dụng (`src/app/`, `src/components/sections/`, `src/components/layout/`).
   - Dùng `border` cho cấu trúc khung tĩnh của layout (`border-border`).
   - Dùng `ring` cho trạng thái tương tác Focus / Active / Trợ năng bàn phím (`focus-visible:ring-2`, `ring-1 ring-primary/70`).
6. **Triệt tiêu Toy Gimmicks & YAGNI:**
   - Không tự sáng tác các hiệu ứng quét laser, thanh đếm lùi giật cục hay hình khối cắt khoét méo mó.
   - Luôn bám sát thiết kế tối giản, thanh lịch của các sản phẩm thực tế lớn (Stripe, Eventbrite, Apple Wallet).

---

## III. QUY CHUẨN TAILWIND CSS & DARK MODE

1. **Thiết kế dựa trên Design Tokens:**
   - 100% sử dụng semantic tokens hệ thống: `bg-background`, `bg-card`, `bg-muted`, `text-foreground`, `text-muted-foreground`, `border-border`.
   - Cấm hardcode các giá trị màu sắc tùy tiện (`#123456`, `bg-blue-500`) mà không thông qua biến theme.
2. **Ghi đè thuộc tính Dark Mode (CSS Specificity):**
   - Khi ghi đè component gốc đã có variant `dark:` (như `<Input>` và `<SelectTrigger>` có `dark:bg-input/30`), bắt buộc dùng tiền tố `dark:` để đè: `className="... bg-transparent dark:bg-transparent ..."`.
3. **Cú pháp Gradient & Kích thước Hiện đại:**
   - Dùng cú pháp gradient hiện đại `bg-linear-to-*` thay cho cú pháp cũ `bg-gradient-to-*`.
   - Ưu tiên dùng các token kích thước semantic của theme (`h-125`, `h-150`, `min-w-40`, `min-w-45`) thay vì lạm dụng arbitrary values (`h-[500px]`, `min-w-[180px]`).
4. **Tách biệt CSS Modules:**
   - `globals.css`: Chứa Design tokens, theme variables, `@layer base`.
   - `src/styles/effects.css`: Chứa `@theme inline` (keyframes & animations) và `@layer utilities`.

---

## IV. TIÊU CHUẨN SEO, GEO (AI SEARCH ENGINES) & ACCESSIBILITY

1. **Cây Tiêu đề (Heading Hierarchy - Không nhảy cóc):**
   - `<h1>`: Duy nhất 1 thẻ trên toàn trang.
   - `<h2>`: Tiêu đề chính của từng section lớn.
   - `<h3>`: Tên của các sự kiện / card con bên trong section.
2. **Quy tắc Landmark WAI-ARIA & Duy nhất 1 `<main>`:**
   - Toàn bộ cây DOM của trang chỉ được phép có **duy nhất 1 thẻ `<main>`** hiển thị.
   - Tuyệt đối KHÔNG lồng thẻ `<main>` bên trong một thẻ `<main>` khác ở Sub-layout (dùng `role="region"` hoặc thẻ `<div>` thay thế).
   - Mọi `<section>` đều phải có `aria-labelledby="[id-tiêu-đề]"`.
   - Mọi nút icon đơn lẻ bắt buộc có `aria-label`.
3. **GEO (Generative Engine Optimization) & Local Discovery:**
   - Các trang sự kiện bắt buộc nhúng **JSON-LD Schema.org** chuẩn W3C (`Event`, `Place`, `Offer`, `Organizer`, `PostalAddress` kèm tọa độ `geo: { latitude, longitude }`).
   - Dữ liệu sự kiện có mật độ ngữ nghĩa cao (Semantic Density), giúp các công cụ tìm kiếm AI (ChatGPT, Perplexity, Gemini, Google AI Overviews) đọc hiểu và trích xuất chuẩn xác lịch trình, địa điểm, trạng thái vé (InStock/SoldOut) và mức giá.
4. **Semantic Date & Form:**
   - Thời gian hiển thị sự kiện luôn dùng thẻ `<time dateTime="[ISO-8601]">`.
   - Form tìm kiếm hỗ trợ Progressive Enhancement: có `action="/events" method="GET"`, `<Input name="q">`.
5. **Tổ chức Dữ liệu Tách biệt (Data Separation):**
   - Mọi dữ liệu mẫu, mock events, danh mục được tách riêng vào thư mục `src/data/` kèm TypeScript interface chặt chẽ. CẤM hardcode trực tiếp vào component.

---

## V. HIỆU NĂNG ĐỈNH CAO & CORE WEB VITALS (60FPS EXPERIENCE)

1. **Server-Component-First (RSC Paradigm):**
   - Mặc định 100% component là Server Components để giảm thiểu Client Bundle Size và tăng tốc TTFB (Time to First Byte).
   - Chỉ gắn `"use client"` ở component tầng lá (leaf components) thực sự cần xử lý state tương tác hoặc browser APIs.
2. **INP (Interaction to Next Paint) < 200ms & Zero-Jank Scroll:**
   - Triệt tiêu hoàn toàn các JavaScript scroll listeners nặng chạy trên Main Thread; ưu tiên bố cục CSS thuần túy (`sticky`, `fixed`, CSS transforms) để đảm bảo cuộn mượt mà 60fps trên thiết bị di động.
3. **LCP (Largest Contentful Paint) < 2.5s & CLS = 0:**
   - **DUY NHẤT 1 ảnh** trên toàn trang mang thuộc tính `priority` (ảnh LCP ở Hero Section).
   - Tất cả ảnh còn lại (Below the fold) để chế độ Lazy Load mặc định, luôn khai báo đầy đủ `fill`, `sizes` và `className="object-cover"`.
   - Khai báo kích thước hoặc tỷ lệ khung hình cố định (aspect-ratio) cho ảnh/cards để triệt tiêu hoàn toàn hiện tượng giật layout (CLS = 0).
4. **Triệt tiêu lỗi Hydration Mismatch:**
   - Luôn duy trì `suppressHydrationWarning` trên cả thẻ `<html>` và `<body>` trong `src/app/layout.tsx`.
5. **Kích thước File Tinh gọn (Anti-Monolith):**
   - Khống chế kích thước file dưới 150 - 200 dòng. Các module phức tạp phải phân rã thành component con độc lập trong `@/components/sections/[module]/`.

---

## VI. TIÊU CHUẨN CODE HYGIENE & ENTERPRISE CLEAN CODE

1. **Tuyệt đối cấm Dead Code (Zero Dead Code):**
   - Nghiêm cấm để lại các đoạn code cũ bị comment vô hiệu hóa (`// const x = ...` hoặc `{/* <div ...> */}`) trong mã nguồn sản phẩm.
2. **Nguyên tắc Comment "Why, not What":**
   - Tuyệt đối không viết comment tầm thường mô tả lại cú pháp hiển nhiên.
   - Chỉ comment để giải thích lý do xử lý logic phức tạp, quyết định kiến trúc, hoặc ràng buộc nghiệp vụ đặc thù.
3. **Chuẩn hóa TSDoc cho Utilities:**
   - Các hàm tính toán, helper logic hoặc custom hooks bắt buộc có cú pháp TSDoc: mục đích, `@param`, `@returns`.
