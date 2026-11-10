import Link from "next/link";
import { footerLinks } from "@/data/navigation";
import { Logo } from "../shared/logo";
import { siteConfig } from "@/data/site";
import { Container } from "./container";

// --- CUSTOM BRAND ICONS ---
const FacebookIcon = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);
const InstagramIcon = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);
const TwitterIcon = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
  </svg>
);
const YoutubeIcon = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
    <path d="m10 15 5-3-5-3z" />
  </svg>
);
// --------------------------

export function SiteFooter() {
  return (
    <footer className="w-full border-t border-border bg-card pt-16">
      <Container>
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 md:grid-cols-4 lg:gap-16">
          {/* Cột 1: Thương hiệu */}
          <div className="flex flex-col">
            <Logo className="mb-6" />
            <p className="mb-6 text-sm leading-relaxed text-muted-foreground">
              Nền tảng đặt vé sự kiện hàng đầu, mang đến cho bạn những trải
              nghiệm giải trí tuyệt vời nhất với quy trình mua vé an toàn và
              nhanh chóng.
            </p>
            <div className="flex gap-4">
              <Link
                href="#"
                aria-label="Theo dõi TicketLuxe trên Facebook"
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                <FacebookIcon className="h-5 w-5" />
              </Link>
              <Link
                href="#"
                aria-label="Theo dõi TicketLuxe trên Instagram"
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                <InstagramIcon className="h-5 w-5" />
              </Link>
              <Link
                href="#"
                aria-label="Theo dõi TicketLuxe trên X (Twitter)"
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                <TwitterIcon className="h-5 w-5" />
              </Link>
              <Link
                href="#"
                aria-label="Theo dõi TicketLuxe trên YouTube"
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                <YoutubeIcon className="h-5 w-5" />
              </Link>
            </div>
          </div>

          {/* Cột 2: Khám phá */}
          <div className="flex flex-col">
            <h4 className="mb-6 font-bold text-primary">Khám phá</h4>
            <ul className="flex flex-col gap-3 text-sm text-muted-foreground">
              {footerLinks.discover.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="hover:text-primary hover:underline transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Cột 3: Ban tổ chức */}
          <div className="flex flex-col">
            <h4 className="mb-6 font-bold text-primary">
              Dành cho Ban tổ chức
            </h4>
            <ul className="flex flex-col gap-3 text-sm text-muted-foreground">
              {footerLinks.organizer.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="hover:text-primary hover:underline transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Cột 4: Hỗ trợ */}
          <div className="flex flex-col">
            <h4 className="mb-6 font-bold text-primary">Hỗ trợ khách hàng</h4>
            <ul className="flex flex-col gap-3 text-sm text-muted-foreground">
              {footerLinks.support.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="hover:text-primary hover:underline transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bản quyền (Bottom Bar) */}
        <div className="mt-16 flex flex-col items-center justify-between border-t border-border py-8 md:flex-row">
          <p className="mb-4 text-xs text-muted-foreground md:mb-0">
            {siteConfig.copyright}
          </p>
          <div className="flex gap-4 text-xs text-muted-foreground">
            <Link href="#" className="hover:text-primary transition-colors">
              Tiếng Việt (VN)
            </Link>
            <Link href="#" className="hover:text-primary transition-colors">
              VNĐ (₫)
            </Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}
