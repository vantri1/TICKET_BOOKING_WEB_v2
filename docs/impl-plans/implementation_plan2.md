# Plan triển khai Trang chủ TicketLuxe

---

## Bước 1: Cài shadcn components

```bash
npx shadcn@latest add input accordion badge card separator sheet
```

> Sau khi chạy, kiểm tra `src/components/ui/` phải có 6 file mới.

---

## Bước 2: Tạo cấu trúc thư mục

```bash
# Tạo folders (chưa code gì, chỉ tạo cấu trúc)
mkdir src/components/layout
mkdir src/components/sections/home
mkdir src/components/shared
mkdir src/data
mkdir src/types
mkdir src/hooks
```

Kết quả:
```
src/
├── app/
│   ├── globals.css              ← ✅ Đã xong
│   ├── layout.tsx               ← Sửa: SEO + route group
│   ├── (public)/
│   │   ├── layout.tsx           ← MỚI: Header + Footer wrapper
│   │   └── page.tsx             ← MỚI: Home page (assemble sections)
│   ├── (auth)/                  ← Tạo sau
│   └── (dashboard)/             ← Tạo sau
├── components/
│   ├── ui/                      ← Shadcn (auto)
│   ├── layout/                  ← MỚI
│   │   ├── site-header.tsx
│   │   ├── mobile-nav.tsx
│   │   ├── site-footer.tsx
│   │   └── index.ts
│   ├── sections/home/           ← MỚI (9 files)
│   │   ├── hero-section.tsx
│   │   ├── categories-section.tsx
│   │   ├── featured-events-section.tsx
│   │   ├── how-it-works-section.tsx
│   │   ├── organizer-cta-section.tsx
│   │   ├── testimonials-section.tsx
│   │   ├── about-section.tsx
│   │   ├── faq-section.tsx
│   │   ├── newsletter-section.tsx
│   │   └── index.ts
│   └── shared/                  ← MỚI
│       ├── section-container.tsx
│       └── index.ts
├── data/                        ← MỚI
│   ├── site.ts                  ← Site config
│   ├── navigation.ts            ← Nav links
│   └── home.ts                  ← Home page content
├── styles/
│   └── effects.css              ← ✅ Đã xong
├── lib/
│   └── utils.ts                 ← ✅ Đã có
├── hooks/
└── types/
    └── index.ts
```

---

## Bước 3: SEO — Root layout

### [app/layout.tsx](file:///d:/TicketBooking/ticket-booking-web/src/app/layout.tsx)

```tsx
import type { Metadata } from "next";
import { Space_Grotesk, Geist_Mono } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://ticketluxe.vn"),
  title: {
    template: "%s | TICKETLuxe",
    default: "TICKETLuxe - Nền tảng đặt vé sự kiện cao cấp",
  },
  description:
    "Khám phá và đặt vé các buổi hòa nhạc, hội thảo, thể thao và sân khấu hấp dẫn nhất Việt Nam.",
  keywords: ["đặt vé", "sự kiện", "concert", "hội thảo", "TicketLuxe"],
  openGraph: {
    type: "website",
    locale: "vi_VN",
    siteName: "TICKETLuxe",
    title: "TICKETLuxe - Nền tảng đặt vé sự kiện cao cấp",
    description: "Khám phá và đặt vé sự kiện hấp dẫn nhất Việt Nam.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="vi"
      className={`${spaceGrotesk.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
```

> [!IMPORTANT]
> Root layout **KHÔNG** chứa Header/Footer. Header/Footer nằm trong `(public)/layout.tsx` vì trang auth/dashboard có layout khác.

---

## Bước 4: Tạo data files (static content, KHÔNG hardcode)

### [data/site.ts](file:///d:/TicketBooking/ticket-booking-web/src/data/site.ts)
```ts
export const siteConfig = {
  name: "TICKETLuxe",
  description: "Nền tảng đặt vé sự kiện cao cấp",
  url: "https://ticketluxe.vn",
  copyright: `© ${new Date().getFullYear()} TICKETLuxe. All rights reserved.`,
};
```

### [data/navigation.ts](file:///d:/TicketBooking/ticket-booking-web/src/data/navigation.ts)
```ts
export const mainNavItems = [
  { label: "Khám phá", href: "/events" },
  { label: "Tạo sự kiện", href: "/organizer" },
  { label: "Về chúng tôi", href: "/about" },
];

export const footerNavItems = [
  { label: "Điều khoản", href: "/terms" },
  { label: "Bảo mật", href: "/privacy" },
  { label: "Liên hệ", href: "/contact" },
  { label: "Trung tâm trợ giúp", href: "/help" },
];
```

### [data/home.ts](file:///d:/TicketBooking/ticket-booking-web/src/data/home.ts)
```ts
// Tách static content ra file riêng — sau này dễ thay bằng CMS/API
export const heroContent = {
  title: "Tìm kiếm sự kiện tuyệt vời đang diễn ra tại",
  highlight: "thành phố",
  titleEnd: "của bạn.",
  description:
    "Khám phá các buổi hòa nhạc, hội thảo, thể thao và sân khấu hấp dẫn nhất. Đặt vé ngay hôm nay với TICKETLuxe.",
  searchPlaceholder: "Tìm kiếm sự kiện, nghệ sĩ...",
  locationPlaceholder: "Thành phố",
};

export const categories = [
  { icon: "Music", label: "Hòa nhạc", href: "/events?cat=concert" },
  { icon: "GraduationCap", label: "Hội thảo", href: "/events?cat=conference" },
  { icon: "Trophy", label: "Thể thao", href: "/events?cat=sports" },
  { icon: "Drama", label: "Sân khấu", href: "/events?cat=theater" },
];

export const faqItems = [
  {
    question: "Làm thế nào để nhận vé sau khi thanh toán?",
    answer: "Vé điện tử sẽ được gửi trực tiếp vào email...",
  },
  {
    question: "Tôi có thể hoàn hủy vé không?",
    answer: "Chính sách hoàn hủy phụ thuộc vào từng ban tổ chức...",
  },
  {
    question: "Hình thức thanh toán nào được chấp nhận?",
    answer: "Chúng tôi chấp nhận thẻ tín dụng/ghi nợ...",
  },
];

// ... thêm testimonials, stats, featured events data tương tự
```

---

## Bước 5: Layout components

### Thứ tự code:

| # | File | Shadcn dùng | Mô tả |
|---|---|---|---|
| 5a | `shared/section-container.tsx` | — | Wrapper max-width + padding |
| 5b | `layout/site-header.tsx` | Button, Sheet | Top nav bar |
| 5c | `layout/mobile-nav.tsx` | Sheet, SheetTrigger, SheetContent | Mobile menu |
| 5d | `layout/site-footer.tsx` | — | Footer |
| 5e | `layout/index.ts` | — | Barrel export |
| 5f | `app/(public)/layout.tsx` | — | Wrap Header + Footer |

### Hướng dẫn code `site-header.tsx`:

```tsx
// Dùng:
// - <Button> shadcn cho CTA + Login
// - <Sheet> shadcn cho mobile menu
// - <Link> next/link cho navigation
// - Data từ data/navigation.ts (không hardcode nav items)
// - Semantic: <header> + <nav> tags
// - Sticky: sticky top-0 z-50
// - Border bottom: border-b border-outline-variant

// KHÔNG:
// - Hardcode bg-[#0F172A] → dùng bg-primary
// - Hardcode text color → dùng text-primary, text-muted-foreground
// - Inline nav items → import từ data/navigation.ts
```

### Hướng dẫn code `section-container.tsx`:

```tsx
// Wrapper component để mọi section đồng nhất spacing
// Props: className, children, as (tag name)

// Output: <section className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
// Tránh lặp pattern này trong mỗi section
```

---

## Bước 6: Home page sections

### Thứ tự code (theo dependency):

| # | Section | Shadcn dùng | Heading |
|---|---|---|---|
| 6a | `hero-section.tsx` | Input, Button, Badge, Card, Separator | `<h1>` |
| 6b | `categories-section.tsx` | Card | `<h2>` |
| 6c | `featured-events-section.tsx` | Badge, Button | `<h2>` |
| 6d | `how-it-works-section.tsx` | Card, Button | `<h2>` |
| 6e | `organizer-cta-section.tsx` | Button | `<h2>` |
| 6f | `testimonials-section.tsx` | Card | `<h2>` |
| 6g | `about-section.tsx` | Card, Badge | `<h2>` |
| 6h | `faq-section.tsx` | Accordion | `<h2>` |
| 6i | `newsletter-section.tsx` | Input, Button | `<h2>` |
| 6j | `index.ts` | — | Barrel export |

### Quy tắc cho MỌI section:

```tsx
// ✅ ĐÚNG
<SectionContainer id="categories" aria-labelledby="categories-heading">
  <h2 id="categories-heading" className="text-headline-md font-bold text-primary mb-8">
    Khám phá theo danh mục
  </h2>
  {/* nội dung */}
</SectionContainer>

// ❌ SAI — hardcode spacing, không có semantic
<div className="w-full px-4 md:px-10 max-w-[1280px] mx-auto py-16">
  <p className="text-[32px] font-bold text-[#000] mb-8">Khám phá theo danh mục</p>
</div>
```

### Mapping class — tra theo [cheatsheet](file:///c:/Users/Lenovo/.gemini/antigravity-ide/brain/9eee1974-c040-40f3-8959-990cf79e335b/design-mapping-cheatsheet.md)

| code.html | Next.js |
|---|---|
| `bg-surface-main` | `bg-card` |
| `bg-[#0F172A]` | `bg-primary` |
| `text-secondary` | `text-muted-foreground` |
| `text-on-primary` | `text-primary-foreground` |
| `border-outline-variant` | `border-outline-variant` |
| `text-display-lg font-display-lg` | `text-display-lg font-bold` |
| `rounded-lg` (code.html=32px) | `rounded-[2rem]` hoặc `rounded-3xl` |

---

## Bước 7: Assemble home page

### [app/(public)/page.tsx](file:///d:/TicketBooking/ticket-booking-web/src/app/(public)/page.tsx)

```tsx
import {
  HeroSection,
  CategoriesSection,
  FeaturedEventsSection,
  HowItWorksSection,
  OrganizerCtaSection,
  TestimonialsSection,
  AboutSection,
  FaqSection,
  NewsletterSection,
} from "@/components/sections/home";

export default function HomePage() {
  return (
    <main>
      <HeroSection />
      <CategoriesSection />
      <FeaturedEventsSection />
      <HowItWorksSection />
      <OrganizerCtaSection />
      <TestimonialsSection />
      <AboutSection />
      <FaqSection />
      <NewsletterSection />
    </main>
  );
}
```

> [!TIP]
> Page file MỎNG — chỉ import và assemble. Tất cả logic/UI nằm trong section components.

---

## Bước 8: Verify

```bash
npm run build     # Check lỗi compile
npm run dev       # Visual check
```

Checklist:
- [ ] Font Space Grotesk đúng
- [ ] Heading hierarchy: h1 (hero) → h2 (sections) → h3 (cards)
- [ ] View Source: `<title>`, `<meta description>`, `lang="vi"`
- [ ] Responsive: mobile (375px), tablet (768px), desktop (1280px+)
- [ ] Tất cả buttons dùng shadcn `<Button>`, không custom riêng
- [ ] Không có hardcode hex (`bg-[#0F172A]`)
- [ ] Static content nằm trong `data/`, không inline

---

## SEO Heading Hierarchy

```
<h1> Tìm kiếm sự kiện tuyệt vời...     ← Hero (1 duy nhất)
  <h2> Khám phá theo danh mục            ← Categories
  <h2> Sự kiện nổi bật                   ← Featured Events
    <h3> ĐẠI NHẠC HỘI MÙA HÈ 2024      ← Event card
    <h3> TECH SUMMIT 2024                ← Event card
  <h2> Cách thức hoạt động               ← How It Works
    <h3> Dành cho Khán giả               ← Sub-section
    <h3> Dành cho Nhà tổ chức            ← Sub-section
      <h4> Khám phá sự kiện             ← Step title
      <h4> Thanh toán an toàn           ← Step title
  <h2> Nâng tầm sự kiện của bạn         ← Organizer CTA
  <h2> Câu chuyện khách hàng            ← Testimonials
  <h2> Về TICKETLuxe                    ← About
  <h2> Câu hỏi thường gặp              ← FAQ
  <h2> Không bỏ lỡ sự kiện hấp dẫn     ← Newsletter
```

---

## Icons — Dùng Lucide (shadcn default)

Mapping Material Symbols → Lucide:

| Design (Material Symbols) | Lucide equivalent | Import |
|---|---|---|
| `music_note` | `Music` | `lucide-react` |
| `school` | `GraduationCap` | `lucide-react` |
| `sports_soccer` | `Trophy` | `lucide-react` |
| `theater_comedy` | `Drama` | `lucide-react` |
| `search` | `Search` | `lucide-react` |
| `location_on` | `MapPin` | `lucide-react` |
| `local_activity` | `Ticket` | `lucide-react` |
| `star` | `Star` | `lucide-react` |
| `expand_more` | `ChevronDown` | `lucide-react` |
| `arrow_outward` | `ArrowUpRight` | `lucide-react` |
| `group` | `Users` | `lucide-react` |
| `storefront` | `Store` | `lucide-react` |
| `verified` | `BadgeCheck` | `lucide-react` |
| `menu` | `Menu` | `lucide-react` |
| `close` | `X` | `lucide-react` |

> [!NOTE]
> Lucide đã được cài sẵn khi init shadcn (dependency của button). Không cần cài thêm.
