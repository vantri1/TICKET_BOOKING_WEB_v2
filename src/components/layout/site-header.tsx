import { mainNavItems } from "@/data/navigation";
import Link from "next/link";
import { Button } from "../ui/button";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 bg-card/95 backdrop-blur-sm border-b border-border w-full">
      <div className="flex justify-between items-center h-20 w-full px-4 md:px-10 max-w-7xl mx-auto">
        <Link
          href="/"
          className="text-2xl font-bold tracking-tighter text-primary"
        >
          TICKETLuxe
        </Link>
        <nav className="hidden md:flex items-center gap-8">
          {mainNavItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="relative text-muted-foreground hover:text-primary transition-colors text-sm font-bold group py-2"
            >
              {item.label}
              <span className="absolute bottom-0 left-0 w-full h-0.5 bg-primary scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300 ease-out" />
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-4">
          <Button className="hidden md:inline-flex" variant={"ghost"}>
            Đăng nhập
          </Button>
          <Button className="px-6">Tạo sự kiện</Button>
        </div>
      </div>
    </header>
  );
}
