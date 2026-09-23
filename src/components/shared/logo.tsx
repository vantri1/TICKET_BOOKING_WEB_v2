import Link from "next/link";
import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
}

export function Logo({ className }: LogoProps) {
  return (
    <Link
      href="/"
      className={cn(
        "text-2xl font-bold tracking-tighter text-primary inline-block",
        className,
      )}
    >
      Ticket<span className="text-blue-600">Luxe</span>
    </Link>
  );
}
