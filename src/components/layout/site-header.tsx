import { Button } from "../ui/button";
import { Logo } from "../shared/logo";
import { MobileNav } from "./mobile-nav";
import { DesktopNav } from "./desktop-nav";
import { Container } from "./container";
import { UserNav } from "./user-nav";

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
          <Button className="px-3 font-bold text-xs md:text-sm md:px-6">
            Tạo sự kiện
          </Button>
        </div>
      </Container>
    </header>
  );
}
