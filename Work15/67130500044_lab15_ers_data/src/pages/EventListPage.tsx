
import { useLoaderData } from 'react-router';
import EventCard from "../components/event/EventCard";
import type { eventsLoader } from '../loaders/eventLoaders';


export default function EventListPage() {
  const { events } = useLoaderData<typeof eventsLoader>();


  return (
    <div className="page">
      <section className="event-grid">
        {events.map((event) => (
          <EventCard key={event.id} event={event} />
        ))}
      </section>
    </div>
  );
}
