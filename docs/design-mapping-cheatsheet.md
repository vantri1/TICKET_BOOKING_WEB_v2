# TicketLuxe — Design → Next.js Mapping Cheatsheet

Khi bạn nhìn [code.html](file:///d:/TicketBooking/ticket-booking-web/theme/stitch_duplicate_dl_of_modern_typography_masking_ui/ticketluxe_home_refined_masking_clean_layout/code.html) hoặc [DESIGN.md](file:///d:/TicketBooking/ticket-booking-web/theme/stitch_duplicate_dl_of_modern_typography_masking_ui/ticketluxe_design_narrative/DESIGN.md) rồi code trong Next.js, tra bảng dưới đây.

---

## 1. Colors — Backgrounds

| Trong code.html | Màu hex | Trong Next.js | Ghi chú |
|---|---|---|---|
| `bg-surface-main` | `#FFFFFF` | `bg-card` | Pure white surface |
| `bg-surface-alt` / `bg-[#F8FAFC]` | `#F8FAFC` | `bg-muted` | Off-white sections (FAQ, alt rows) |
| `bg-surface` / `bg-background` | `#F7F9FB` | `bg-background` | Page background |
| `bg-surface-container-low` | `#F2F4F6` | `bg-surface-container-low` | ✅ Custom token |
| `bg-surface-container` | `#ECEEF0` | `bg-surface-container` | ✅ Custom token |
| `bg-surface-container-high` | `#E6E8EA` | `bg-surface-container-high` | ✅ Custom token |
| `bg-surface-container-highest` | `#E0E3E5` | `bg-surface-container-highest` | ✅ Custom token |
| `bg-[#0F172A]` | `#0F172A` | `bg-primary` | Navy-black (buttons, dark sections) |
| `bg-primary` (trong code.html) | `#000000` | `bg-primary` | ⚠️ Đã map sang `#0F172A` |

## 2. Colors — Text

| Trong code.html | Màu hex | Trong Next.js | Ghi chú |
|---|---|---|---|
| `text-on-surface` | `#191C1E` | `text-foreground` | Main text |
| `text-primary` | `#000000` | `text-primary` | Headings, bold text |
| `text-secondary` | `#5F5E5E` | `text-muted-foreground` | Secondary/description text |
| `text-on-surface-variant` | `#45464D` | `text-on-surface-variant` | ✅ Custom token — text phụ đậm hơn |
| `text-on-primary` / `text-white` | `#FFFFFF` | `text-primary-foreground` | Text trên nền dark |
| `text-on-secondary` | `#FFFFFF` | `text-secondary-foreground` | Text trên nền secondary |
| `text-outline` | `#76777D` | `text-outline` | ✅ Custom token — placeholder text |
| `text-accent-blue` | `#0B57D0` | `text-accent-blue` | ✅ Custom token — links, interactive |

## 3. Colors — Borders

| Trong code.html | Màu hex | Trong Next.js | Ghi chú |
|---|---|---|---|
| `border-outline-variant` | `#C6C6CD` | `border-outline-variant` | ✅ Custom — card borders, dividers |
| `border-[#E2E8F0]` | `#E2E8F0` | `border-border` | Shadcn default border (gần giống) |
| `border-primary` | `#000000` | `border-primary` | Focus state, strong borders |
| `border-white/20` | white 20% | `border-white/20` | Giữ nguyên — overlay borders |

## 4. Colors — Đặc biệt

| Trong code.html | Trong Next.js | Ghi chú |
|---|---|---|
| `bg-inverse-surface` | `bg-inverse-surface` | ✅ Custom — dark chips (`#2D3133`) |
| `text-inverse-on-surface` | `text-inverse-on-surface` | ✅ Custom — text trên dark chips |
| `bg-primary-container` | `bg-primary-container` | ✅ Custom — subtle primary bg (`#131B2E`) |
| `text-on-primary-container` | `text-on-primary-container` | ✅ Custom |
| `bg-error-container` | `bg-error-container` | ✅ Custom — error bg (`#FFDAD6`) |
| `bg-primary-fixed` | `bg-primary-fixed` | ✅ Custom — fixed primary (`#DAE2FD`) |
| `bg-destructive` / `bg-error` | `bg-destructive` | Shadcn built-in |

---

## 5. Typography

| Trong code.html | Trong Next.js | Size / Weight |
|---|---|---|
| `text-display-lg font-display-lg` | `text-display-lg` | 48px / 700 / -0.02em |
| `text-display-lg-mobile font-display-lg-mobile` | `text-display-lg-mobile` | 36px / 700 / -0.02em |
| `text-headline-md font-headline-md` | `text-headline-md` | 32px / 600 / -0.01em |
| `text-headline-sm font-headline-sm` | `text-headline-sm` | 24px / 600 |
| `text-body-lg font-body-lg` | `text-body-lg` | 18px / 400 |
| `text-body-md font-body-md` | `text-body-md` | 16px / 400 |
| `text-label-md font-label-md` | `text-label-md` | 14px / 500 / 0.02em |
| `text-label-sm font-label-sm` | `text-label-sm` | 12px / 500 / 0.04em |

> [!TIP]
> Trong code.html phải viết `text-display-lg font-display-lg` (2 classes). Trong Next.js chỉ cần `text-display-lg` vì `--font-size-*` tokens đã bao gồm cả line-height và letter-spacing. Tuy nhiên **font-weight** bạn vẫn cần thêm riêng: `font-bold` (700) hoặc `font-semibold` (600).

---

## 6. Spacing & Layout

| Trong code.html | Trong Next.js | Giá trị |
|---|---|---|
| `max-w-container-max` | `max-w-container-max` | 1280px |
| `px-margin-mobile` | `px-margin-mobile` | 16px |
| `px-margin-desktop` | `px-margin-desktop` | 40px |
| `gap-gutter` | `gap-gutter` | 24px |
| `gap-base` | `gap-base` | 8px |

**Layout pattern chuẩn:**
```jsx
<div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
```

---

## 7. Border Radius

| Trong code.html | Trong Next.js | Giá trị | Dùng cho |
|---|---|---|---|
| `rounded-full` | `rounded-full` | 9999px | Pill buttons |
| `rounded-lg` | `rounded-3xl` hoặc `rounded-[2rem]` | ~32px | Cards (design = 32px) |
| `rounded-lg` (inputs) | `rounded-md` | ~12.8px | Input fields |
| `rounded-2xl` | `rounded-2xl` | ~28.8px | Large containers |

> [!WARNING]
> **`rounded-lg` trong code.html ≠ `rounded-lg` trong Next.js!** Code.html override Tailwind mặc định (`rounded-lg = 2rem`). Trong Next.js, `rounded-lg = 1rem` (base radius). Dùng `rounded-3xl` hoặc `rounded-[2rem]` cho cards.

---

## 8. Visual Effects

| Trong code.html | Trong Next.js | File |
|---|---|---|
| `text-mask-gradient` | `text-mask-gradient` | effects.css |
| `text-mask-video-sim` | `text-mask-video-sim` | effects.css |
| `text-mask-image` | `text-mask-image` + `style={{ '--mask-image': "url('...')" }}` | effects.css |
| `animate-float-hero` | `animate-float-hero` | effects.css |
| `animate-marquee-left` | `animate-marquee-left` | effects.css |
| `animate-marquee-right` | `animate-marquee-right` | effects.css |
| `mask-horizontal` | `mask-horizontal` | effects.css |

---

## 9. Component Patterns — Quick Reference

### Button Primary (Pill)
```jsx
// code.html:  bg-[#0F172A] text-white rounded-full
// Next.js:
<button className="bg-primary text-primary-foreground font-bold text-label-md px-6 py-3 rounded-full">
```

### Button Secondary (Outline)
```jsx
// code.html:  border border-outline-variant text-primary rounded-full
// Next.js:
<button className="border border-outline-variant text-primary font-bold text-label-md px-6 py-3 rounded-full">
```

### Card
```jsx
// code.html:  bg-surface-main rounded-lg border border-outline-variant
// Next.js:
<div className="bg-card rounded-[2rem] border border-outline-variant shadow-sm">
```

### Section Container
```jsx
// code.html:  max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop
// Next.js:    (giữ nguyên)
<section className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-16">
```
