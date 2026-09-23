"use client";
import { mainNavItems } from "@/data/navigation";
import Link from "next/link";
import { usePathname } from "next/navigation";

export function DesktopNav() {
  const pathname = usePathname();
  return mainNavItems.map((item) => {
    const isActive = pathname === item.href;
    return (
      <Link
        key={item.href}
        href={item.href}
        className={`relative ${isActive ? "text-primary font-bold" : "text-muted-foreground hover:text-primary transition-colors font-medium"} text-sm group py-2`}
      >
        {item.label}
        <span
          className={`absolute bottom-0 left-0 w-full h-0.5 bg-primary ${isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"} transition-transform origin-left duration-300 ease-out`}
        />
      </Link>
    );
  });
}
