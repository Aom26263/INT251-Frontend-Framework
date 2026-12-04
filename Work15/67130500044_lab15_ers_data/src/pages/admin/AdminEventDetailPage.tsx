import { Link, useLoaderData } from "react-router";
import EventDetailCard from "../../components/event/EventDetailCard";
import { eventLoader } from '../../loaders/eventLoaders';

export default function AdminEventDetailPage() {
const {event} =  useLoaderData<typeof eventLoader>();

  return (
    <div className="page">
      <nav className="breadcrumb" aria-label="Breadcrumb">
        <Link to="/admin/events">Manage events</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">{event.name}</span>
      </nav>

      <EventDetailCard event={event} />
    </div>
  );
}
