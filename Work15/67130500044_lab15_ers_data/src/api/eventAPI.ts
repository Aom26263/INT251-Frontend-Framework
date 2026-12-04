import type { EventItem, EventInput, EventType } from "../types/event";
import { request } from "./client";

export function getEvents(signal?: AbortSignal) {
  return request<EventItem[]>("/events", { signal });
}

export function getEvent(id: string, signal?: AbortSignal) {
  return request<EventItem>(`/events/${id}`, { signal });
}

export function createEvent(event: EventInput) {
  return request<EventItem>("/events", {
    method: "POST",
    body: JSON.stringify(event),
  });
}

export function updateEvent(id: string, event: EventInput) {
  return request<EventItem>(`/events/${id}`, {
    method: "PUT",
    body: JSON.stringify(event),
  });
}

export function deleteEvent(id: string) {
  return request<EventItem>(`/events/${id}`, {
    method: "DELETE",
  });
}

export function getEventTypes(signal?: AbortSignal) {
  return request<EventType[]>("/eventTypes", { signal });
}
