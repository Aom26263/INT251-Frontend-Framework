import { data, redirect, type ActionFunctionArgs } from 'react-router';
import type { EventInput } from '../types/event';
import { createEvent, deleteEvent, updateEvent } from '../api/eventAPI';

export type EventFormErrors = Partial<Record<keyof EventInput, string>>;

export function readEventForm(formData: FormData): EventInput {
  const text = (key: string) => String(formData.get(key) ?? "").trim();
  const num = (key: string) => Number(formData.get(key) ?? 0);

  return {
    name: text("name"),
    organizer: text("organizer"),
    eventType: text("eventType"),
    description: text("description"),
    location: text("location"),
    venue: text("venue"),
    startDate: text("startDate"),
    endDate: text("endDate"),
    startTime: text("startTime"),
    endTime: text("endTime"),
    capacity: num("capacity"),
    enrolledQuantity: num("enrolledQuantity"),
    registrationDeadline: text("registrationDeadline"),
    likes: num("likes"),
    image: text("image"),
  };
}

export function validateEvent(event: EventInput): EventFormErrors {
  const errors: EventFormErrors = {};

  const required: [keyof EventInput, string][] = [
    ["name", "Event name is required"],
    ["eventType", "Please select an event type"],
    ["organizer", "Organizer is required"],
    ["description", "Description is required"],
    ["image", "Image URL is required"],
    ["location", "City is required"],
    ["venue", "Venue is required"],
    ["startDate", "Start date is required"],
    ["endDate", "End date is required"],
    ["startTime", "Start time is required"],
    ["endTime", "End time is required"],
    ["registrationDeadline", "Registration deadline is required"],
  ];
  for (const [key, message] of required) {
    if (!event[key]) errors[key] = message;
  }

  if (event.name && event.name.length < 3) {
    errors.name = "Event name must be at least 3 characters";
  }

  if (event.startDate && event.endDate && event.endDate < event.startDate) {
    errors.endDate = "End date must be on or after the start date";
  }
  if (
    event.startDate &&
    event.startDate === event.endDate &&
    event.startTime &&
    event.endTime &&
    event.endTime <= event.startTime
  ) {
    errors.endTime = "End time must be after the start time";
  }
  if (
    event.registrationDeadline &&
    event.startDate &&
    event.registrationDeadline > event.startDate
  ) {
    errors.registrationDeadline = "Registration deadline must be on or before the start date";
  }

  if (!Number.isInteger(event.capacity) || event.capacity < 1) {
    errors.capacity = "Capacity must be a whole number greater than 0";
  }
  if (!Number.isInteger(event.enrolledQuantity) || event.enrolledQuantity < 0) {
    errors.enrolledQuantity = "Enrolled quantity must be a whole number, 0 or more";
  } else if (!errors.capacity && event.enrolledQuantity > event.capacity) {
    errors.enrolledQuantity = "Enrolled quantity cannot exceed capacity";
  }
  if (!Number.isInteger(event.likes) || event.likes < 0) {
    errors.likes = "Likes must be a whole number, 0 or more";
  }

  return errors;
}

export async function createEventAction({request} : ActionFunctionArgs) {
  const event = readEventForm(await request.formData());
  const errors = validateEvent(event);
  if (Object.keys(errors).length > 0) {
    return data({ errors }, { status: 400 });
  }
  await createEvent(event);
  return redirect("/admin/events");
}

export async function updateEventAction({params, request } : ActionFunctionArgs) {
  const event = readEventForm(await request.formData());
  const errors = validateEvent(event);
  if (Object.keys(errors).length > 0) {
    return data({ errors }, { status: 400 });
  }
  await updateEvent(params.id!, event);
  return redirect("/admin/events");
}

export async function deleteEventAction({ params }: ActionFunctionArgs) {
  await deleteEvent(params.id!);
  return redirect("/admin/events");
}
