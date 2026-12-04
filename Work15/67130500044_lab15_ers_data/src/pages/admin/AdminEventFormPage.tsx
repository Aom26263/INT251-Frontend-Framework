import { Link, useLoaderData } from "react-router";
import EventForm from "../../components/admin/EventForm";
import { eventFormLoader } from '../../loaders/eventLoaders';

export default function AdminEventFormPage() {
  const {event, eventTypes} = useLoaderData<typeof eventFormLoader>();

  return (
    <div className="page page--narrow">
      <nav className="breadcrumb" aria-label="Breadcrumb">
        <Link to="/admin/events">Manage events</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">{event ? `${event.name}` : "Add event"}</span>
      </nav>

      <header className="page__header">
        <div>
          <h1>{event ? "Edit" : "Add"} event</h1>
          <p className="page__subtitle">
            {event
              ? `Update the details of ${event.name}`
              : "Create a new event for the public event list."}
          </p>
        </div>
      </header>

      <EventForm
        key={event?.id ?? "new"} event={event} eventTypes={eventTypes}
      />
    </div>
  );
}
