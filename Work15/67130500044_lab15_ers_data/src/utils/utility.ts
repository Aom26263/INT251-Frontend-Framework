import type { EventItem, EventStatus } from "../types/event";

const DAY_IN_MS = 24 * 60 * 60 * 1000;

/** Parse a `YYYY-MM-DD` string as a local date so it never shifts time zones. */
export function parseDate(value: string): Date {
  const [year, month, day] = value.split("-").map(Number);
  return new Date(year, (month ?? 1) - 1, day ?? 1);
}

/** `2025-01-16` -> `Jan 16, 2025` */
export function formatDate(value: string): string {
  return parseDate(value).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export function daysUntil(value: string, from = new Date()): number {
  return Math.round((parseDate(value).getTime() - from.getTime()) / DAY_IN_MS);
}

export function isSoldOut(
  event: Pick<EventItem, "capacity" | "enrolledQuantity">,
): boolean {
  return event.enrolledQuantity >= event.capacity;
}

export function availableSeats(
  event: Pick<EventItem, "capacity" | "enrolledQuantity">,
): number {
  return Math.max(event.capacity - event.enrolledQuantity, 0);
}

export function getEventStatus(
  event: EventItem,
  now = new Date(),
): EventStatus {
  if (isSoldOut(event)) {
    return { kind: "sold", label: "Sold" };
  }

  if (daysUntil(event.startDate, now) === 0) {
    return { kind: "booking-soon", label: "Booking closes today" };
  }

  if (parseDate(event.startDate).getTime() < now.getTime()) {
    return { kind: "free", label: "Event finished" };
  }

  return { kind: "seats", label: `${availableSeats(event)} Seats available` };
}
