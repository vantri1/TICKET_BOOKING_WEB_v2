"use client";

import { useState, useMemo } from "react";
import { mockTickets } from "@/data/tickets";
import { MyTicketsHeader } from "./my-tickets-header";
import { TicketCard } from "./ticket-card";
import { MyTicketsEmptyState } from "./my-tickets-empty-state";

export function MyTicketsListSection() {
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  // 1. Đếm số lượng theo trạng thái
  const upcomingCount = useMemo(
    () => mockTickets.filter((t) => t.status === "upcoming").length,
    [],
  );
  const pastCount = useMemo(
    () => mockTickets.filter((t) => t.status === "past").length,
    [],
  );
  const cancelledCount = useMemo(
    () => mockTickets.filter((t) => t.status === "cancelled").length,
    [],
  );

  // 2. Lọc danh sách theo statusFilter và searchQuery
  const filteredTickets = useMemo(() => {
    return mockTickets.filter((ticket) => {
      // Lọc trạng thái
      const matchStatus =
        statusFilter === "all" || ticket.status === statusFilter;

      // Lọc từ khóa tìm kiếm
      const query = searchQuery.trim().toLowerCase();
      if (!query) return matchStatus;

      const matchText =
        ticket.eventTitle.toLowerCase().includes(query) ||
        ticket.orderId.toLowerCase().includes(query) ||
        ticket.venue.toLowerCase().includes(query) ||
        ticket.subTickets.some((sub) =>
          sub.ticketCode.toLowerCase().includes(query),
        );

      return matchStatus && matchText;
    });
  }, [searchQuery, statusFilter]);

  return (
    <div className="space-y-6">
      {/* Header tích hợp Select Filter và Search */}
      <MyTicketsHeader
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        statusFilter={statusFilter}
        onStatusFilterChange={(val) => setStatusFilter(val || "all")}
        totalTicketsCount={mockTickets.length}
        upcomingCount={upcomingCount}
        pastCount={pastCount}
        cancelledCount={cancelledCount}
      />

      {/* Danh sách vé hoặc Empty State */}
      {filteredTickets.length === 0 ? (
        <MyTicketsEmptyState
          searchQuery={searchQuery}
          onClearSearch={() => {
            setSearchQuery("");
            setStatusFilter("all");
          }}
        />
      ) : (
        <div className="flex flex-col gap-4">
          {filteredTickets.map((ticket) => (
            <TicketCard key={ticket.id} ticket={ticket} />
          ))}
        </div>
      )}
    </div>
  );
}
