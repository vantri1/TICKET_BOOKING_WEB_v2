import type { Metadata } from "next";
import { OrganizationsSidebar } from "@/components/layout/organizations/organizations-sidebar";
import { OrganizationsHeader } from "@/components/layout/organizations/organizations-header";

export const metadata: Metadata = {
  title: "Cổng Ban Tổ Chức | TicketLuxe Organizations",
  description:
    "Không gian làm việc và quản trị sự kiện dành cho ban tổ chức chuyên nghiệp.",
};

export default function OrganizationsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen bg-background">
      {/* 1. Sidebar cố định trên Desktop */}
      <OrganizationsSidebar />

      {/* 2. Cột nội dung bên phải (Cách lề trái 16 = 64px để chừa chỗ cho Sidebar) */}
      <div className="flex flex-1 flex-col min-w-0 md:pl-16">
        <OrganizationsHeader />
        {/* pb-20 cho menu mobile tránh menu sidebar che nội dung*/}
        <main className="flex-1 p-4 pb-20 sm:p-6 md:pb-8 lg:p-8">
          {children}
        </main>
      </div>
    </div>
  );
}
