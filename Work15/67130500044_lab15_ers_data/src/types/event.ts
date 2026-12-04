export interface EventType {
  id: string;
  name: string;
}

export interface EventItem {
  id: string;
  name: string;
  organizer: string;
  eventType: string;
  description: string;
  location: string;
  venue: string;
  startDate: string;
  endDate: string;
  startTime: string;
  endTime: string;
  capacity: number;
  enrolledQuantity: number;
  registrationDeadline: string;
  likes: number;
  image: string;
}

export type EventInput = Omit<EventItem, "id">;

export type EventStatusKind = "sold" | "seats" | "booking-soon" | "free";

export interface EventStatus {
  kind: EventStatusKind;
  label: string;
}
