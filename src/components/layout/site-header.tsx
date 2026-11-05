import { buttonVariants } from "@/components/ui/button";
import { Logo } from "../shared/logo";
import { MobileNav } from "./mobile-nav";
import { DesktopNav } from "./desktop-nav";
import { Container } from "./container";
import { UserNav } from "./user-nav";
import Link from "next/link";
import { cn } from "cn";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 bg-card/95 backdrop-blur-sm border-b border-border w-full">
      <Container className="flex justify-between items-center h-16 md:h-20">
        <div className="flex justify-between items-center md:hidden">
          <MobileNav />
        </div>
        <Logo />
        <nav className="hidden md:flex items-center gap-8">
          <DesktopNav />
        </nav>
        <div className="flex items-center gap-4">
          <UserNav />
          <Link
            href="/organizations/events"
            className={cn(
              buttonVariants(),
              "px-3 md:px-6 font-bold text-xs md:text-sm",
            )}
          >
            Tạo sự kiện
          </Link>
        </div>
      </Container>
    </header>
  );
}
