import Link from "next/link";
import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
  href?: string;
}

export function Logo({ className, href = "/" }: LogoProps) {
  return (
    <Link
      href={href}
      className={cn(
        "text-2xl font-bold tracking-tighter text-primary inline-block",
        className,
      )}
    >
      Ticket<span className="text-blue-600">Luxe</span>
    </Link>
  );
}
