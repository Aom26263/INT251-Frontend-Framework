import { data, type LoaderFunctionArgs } from "react-router";
import { getEvent, getEvents, getEventTypes } from "../api/eventAPI";
import { HttpError } from "../api/client";

export async function eventsLoader({ request }: LoaderFunctionArgs) {
  await new Promise((resolve) => setTimeout(resolve, 500));
  const events = await getEvents(request.signal);
  return { events };
}

export async function eventLoader({ params, request }: LoaderFunctionArgs) {
  try {
    const event = await getEvent(params.id!, request.signal);
    return { event };
  } catch (err) {
    if (err instanceof HttpError && err.status === 404) {
      throw data("Event not found", { status: 404 });
    }
    throw err;
  }
}

export async function eventFormLoader(args: LoaderFunctionArgs) {
  const [eventTypes, eventData] = await Promise.all([
    getEventTypes(args.request.signal),
    args.params.id ? eventLoader(args) : Promise.resolve(null),
  ]);
  return { eventTypes, event: eventData?.event ?? null };
}
