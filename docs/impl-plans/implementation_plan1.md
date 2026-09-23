# Cấu trúc thư mục Production — TicketLuxe

## Nguyên tắc cốt lõi

| Nguyên tắc | Giải thích |
|---|---|
| **Sections grouped by page** | Sections của Home ở `sections/home/`, của Events ở `sections/events/` — không trộn |
| **Route Groups** | `(public)`, `(auth)`, `(dashboard)` — mỗi nhóm có layout riêng |
| **Shared vs Page-specific** | Dùng ≥2 trang → `shared/`. Dùng 1 trang → `sections/{page}/` |
| **Shadcn UI untouched** | `ui/` chỉ chứa auto-generated. Cần custom → tạo wrapper trong `shared/` |
| **Barrel exports** | Mỗi folder có `index.ts` → import gọn |

---

## Cấu trúc đề xuất

```
src/
│
├── app/                                  ← CHỈ routing + pages
│   ├── globals.css
│   ├── layout.tsx                        ← Root layout (fonts, global metadata)
│   │
│   ├── (public)/                         ← 🌐 Public pages — Header + Footer
│   │   ├── layout.tsx                    ← Wrap Header/Footer cho mọi trang public
│   │   ├── page.tsx                      ← / (Home)
│   │   ├── about/
│   │   │   └── page.tsx                  ← /about
│   │   └── events/
│   │       ├── page.tsx                  ← /events (listing)
│   │       └── [slug]/
│   │           └── page.tsx              ← /events/dai-nhac-hoi-mua-he
│   │
│   ├── (auth)/                           ← 🔐 Auth pages — Layout tối giản
│   │   ├── layout.tsx                    ← Chỉ logo, no header/footer
│   │   ├── login/page.tsx
│   │   ├── register/page.tsx
│   │   └── forgot-password/page.tsx
│   │
│   └── (dashboard)/                      ← 📊 Dashboard — Sidebar layout
│       ├── layout.tsx                    ← Sidebar + top bar
│       ├── page.tsx                      ← /dashboard (redirect hoặc overview)
│       ├── tickets/
│       │   └── page.tsx                  ← /dashboard/tickets (vé của tôi)
│       ├── organizer/
│       │   ├── page.tsx                  ← /dashboard/organizer
│       │   ├── events/
│       │   │   ├── page.tsx              ← /dashboard/organizer/events
│       │   │   ├── new/page.tsx          ← /dashboard/organizer/events/new
│       │   │   └── [id]/
│       │   │       └── page.tsx          ← /dashboard/organizer/events/:id
│       │   └── analytics/page.tsx
│       └── settings/page.tsx
│
├── components/
│   ├── ui/                               ← 🧱 Shadcn ONLY (auto-generated, KHÔNG sửa)
│   │   ├── button.tsx
│   │   ├── input.tsx
│   │   ├── card.tsx
│   │   ├── accordion.tsx
│   │   ├── badge.tsx
│   │   ├── separator.tsx
│   │   ├── sheet.tsx
│   │   └── ...
│   │
│   ├── layout/                           ← 🏗️ Layout components (dùng mọi nơi)
│   │   ├── site-header.tsx               ← Header cho (public)
│   │   ├── site-footer.tsx               ← Footer cho (public)
│   │   ├── mobile-nav.tsx                ← Mobile hamburger menu
│   │   ├── dashboard-sidebar.tsx         ← Sidebar cho (dashboard)
│   │   ├── dashboard-header.tsx          ← Top bar cho (dashboard)
│   │   └── index.ts                      ← barrel export
│   │
│   ├── sections/                         ← 📄 Page-specific sections (GROUPED BY PAGE)
│   │   ├── home/                         ← Sections chỉ dùng cho trang Home
│   │   │   ├── hero-section.tsx
│   │   │   ├── categories-section.tsx
│   │   │   ├── featured-events-section.tsx
│   │   │   ├── how-it-works-section.tsx
│   │   │   ├── organizer-cta-section.tsx
│   │   │   ├── testimonials-section.tsx
│   │   │   ├── about-section.tsx
│   │   │   ├── faq-section.tsx
│   │   │   ├── newsletter-section.tsx
│   │   │   └── index.ts                  ← export tất cả
│   │   ├── events/                       ← (tạo sau) Sections cho trang Events
│   │   └── about/                        ← (tạo sau) Sections cho trang About
│   │
│   └── shared/                           ← ♻️ Reusable business components (dùng ≥2 nơi)
│       ├── event-card.tsx                ← Dùng ở Home + Events listing
│       ├── search-bar.tsx                ← Dùng ở Home + Events listing
│       ├── section-container.tsx         ← Wrapper max-width/padding
│       ├── testimonial-card.tsx          ← (có thể dùng ở Home + About)
│       ├── stat-card.tsx                 ← (có thể dùng ở Home + Dashboard)
│       └── index.ts
│
├── data/                                 ← 📦 Static content & constants
│   ├── navigation.ts                     ← Nav links, footer links
│   ├── home.ts                           ← Home page content (hero text, categories,...)
│   ├── faq.ts                            ← FAQ data
│   └── site.ts                           ← Site-wide config (name, description, URLs)
│
├── lib/                                  ← 🔧 Utilities
│   ├── utils.ts                          ← cn() helper
│   └── constants.ts                      ← App-wide constants
│
├── hooks/                                ← 🪝 Custom React hooks
│   └── use-media-query.ts
│
├── types/                                ← 📐 TypeScript types
│   ├── index.ts
│   └── events.ts
│
└── styles/
    └── effects.css                       ← Text masks + animations
```

---

## Giải thích từng thư mục

### `app/` — Routing layer

> [!IMPORTANT]
> **Page files (`page.tsx`) nên MỎNG.** Chúng chỉ import sections rồi assemble, không chứa logic phức tạp.

```tsx
// app/(public)/page.tsx — Home page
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

### Route Groups — Tại sao?

| Route Group | Layout | Khi nào dùng |
|---|---|---|
| `(public)` | Header + Footer + max-width | Trang marketing, xem event |
| `(auth)` | Logo only, centered card | Login, Register |
| `(dashboard)` | Sidebar + Top bar | Quản lý vé, tổ chức sự kiện |

```tsx
// app/(public)/layout.tsx
import { SiteHeader, SiteFooter } from "@/components/layout";

export default function PublicLayout({ children }) {
  return (
    <>
      <SiteHeader />
      {children}
      <SiteFooter />
    </>
  );
}
```

```tsx
// app/(dashboard)/layout.tsx  
import { DashboardSidebar, DashboardHeader } from "@/components/layout";

export default function DashboardLayout({ children }) {
  return (
    <div className="flex min-h-screen">
      <DashboardSidebar />
      <div className="flex-1">
        <DashboardHeader />
        <main>{children}</main>
      </div>
    </div>
  );
}
```

### `sections/{page}/` — Tại sao group by page?

Khi có 20 trang mà mỗi trang 5-10 sections:

```
❌ BAD — sections/ flat (100+ files lộn xộn)
sections/
├── hero-section.tsx          ← của Home?
├── event-hero-section.tsx    ← của Event detail?
├── organizer-hero.tsx        ← của Dashboard?
└── ... 100 files

✅ GOOD — sections/ grouped by page
sections/
├── home/        ← 9 files, dễ tìm
├── events/      ← 5 files
├── about/       ← 3 files
└── organizer/   ← 8 files
```

### `shared/` vs `sections/` — Quy tắc phân biệt

| Câu hỏi | → Đặt ở |
|---|---|
| Component này CHỈ dùng ở 1 trang? | `sections/{page}/` |
| Component này dùng ở ≥2 trang? | `shared/` |
| Component này là shadcn primitive? | `ui/` (KHÔNG sửa) |
| Component này là layout site-wide? | `layout/` |

**Ví dụ thực tế:**
- `EventCard` → dùng ở Home + Events listing → `shared/event-card.tsx`
- `HeroSection` → CHỈ dùng ở Home → `sections/home/hero-section.tsx`
- `SearchBar` → dùng ở Home + Events → `shared/search-bar.tsx`
- `FaqSection` → nếu CHỈ Home → `sections/home/`, nếu có trang FAQ riêng → `shared/`

### `data/` — Static content

```ts
// data/home.ts
export const heroContent = {
  title: "Tìm kiếm sự kiện tuyệt vời đang diễn ra tại",
  highlightWord: "thành phố",
  subtitle: "của bạn.",
  description: "Khám phá các buổi hòa nhạc, hội thảo...",
};

export const categories = [
  { icon: "Music", label: "Hòa nhạc", href: "/events?category=concert" },
  { icon: "GraduationCap", label: "Hội thảo", href: "/events?category=conference" },
  // ...
];
```

```tsx
// sections/home/hero-section.tsx
import { heroContent } from "@/data/home";

export function HeroSection() {
  return <h1>{heroContent.title} <span>{heroContent.highlightWord}</span></h1>;
}
```

### `index.ts` — Barrel exports

```ts
// components/sections/home/index.ts
export { HeroSection } from "./hero-section";
export { CategoriesSection } from "./categories-section";
export { FeaturedEventsSection } from "./featured-events-section";
// ...
```

Lợi ích: import 1 dòng thay vì 9 dòng:
```tsx
// ✅ Gọn
import { HeroSection, CategoriesSection, FaqSection } from "@/components/sections/home";

// ❌ Rối
import { HeroSection } from "@/components/sections/home/hero-section";
import { CategoriesSection } from "@/components/sections/home/categories-section";
import { FaqSection } from "@/components/sections/home/faq-section";
```

---

## Quy tắc đặt tên file

| Loại | Convention | Ví dụ |
|---|---|---|
| Components | `kebab-case.tsx` | `hero-section.tsx`, `event-card.tsx` |
| Pages | `page.tsx` (Next.js bắt buộc) | `app/(public)/events/page.tsx` |
| Data files | `kebab-case.ts` | `home.ts`, `navigation.ts` |
| Types | `kebab-case.ts` | `events.ts` |
| Hooks | `use-kebab-case.ts` | `use-media-query.ts` |

---

## Open Questions

1. **Icons**: Lucide (shadcn default) hay Material Symbols (như design)?
2. **Images**: Placeholder hay generate?
3. **Dark mode toggle**: Cần nút switch trong header?
