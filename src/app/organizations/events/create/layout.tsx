import { EventManageSidebar } from "@/components/layout/organizations/events/event-manage-sidebar";

export default function CreateEventLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const eventTitle = "Đêm Nhạc Acoustic Mùa Thu 2026";

  return (
    <div className="-m-4 sm:-m-6 lg:-m-8 flex flex-col md:flex-row min-h-[calc(100vh-4rem)]">
      {/* 1. Menu Sidebar cố định Desktop + Drawer Mobile */}
      <EventManageSidebar
        eventTitle={eventTitle}
        isStep1Complete={Boolean(eventTitle.trim())}
      />

      {/* 2. Workspace chính */}
      <div className="flex-1 flex flex-col min-w-0 bg-background">
        <div
          role="region"
          aria-label="Nội dung tạo sự kiện"
          className="flex-1 p-4 sm:p-6 lg:p-8 max-w-6xl w-full mx-auto"
        >
          {children}
        </div>
      </div>
    </div>
  );
}
