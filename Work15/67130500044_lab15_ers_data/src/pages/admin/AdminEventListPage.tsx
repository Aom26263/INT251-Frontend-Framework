import { useState } from "react";
import type { EventItem } from "../../types/event";
import { Link, useLoaderData, useNavigation, useSubmit } from "react-router";
import StatusBadge from "../../components/ui/StatusBadge";
import { formatDate, getEventStatus } from "../../utils/utility";
import ConfirmDialog from "../../components/admin/ConfirmDialog";
import type { eventsLoader } from "../../loaders/eventLoaders";

export function AdminEventListPage() {
  const { events } = useLoaderData<typeof eventsLoader>();
  const [eventToDelete, setEventToDelete] = useState<EventItem | null>(null);
  const submit = useSubmit();
  const navigation = useNavigation();
  const isDeleting = navigation.state === "submitting";

  function handleCancelDelete() {
    if (isDeleting) return;
    setEventToDelete(null);
  }

  function handleConfirmDelete() {
    if (!eventToDelete) return;
    submit(null, {
      method: "post",
      action: `/admin/events/${eventToDelete.id}/delete`,
    });
    setEventToDelete(null);
  }

  return (
    <div className="page">
      <header className="page__header">
        <div>
          <h1>Manage events</h1>
          <p className="page__subtitle">
            {events.length} event{events.length === 1 ? "" : "s"} in the system
          </p>
        </div>
        <Link className="button button--primary" to="/admin/events/new">
          Add Event <span aria-hidden="true">+</span>
        </Link>
      </header>

      <div className="table-wrap">
        <table className="event-table">
          <thead>
            <tr>
              <th scope="col">Event</th>
              <th scope="col">Type</th>
              <th scope="col">Location</th>
              <th scope="col">Date &amp; time</th>
              <th scope="col">Enrolled</th>
              <th scope="col">Status</th>
              <th scope="col" className="event-table__actions">
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            {events.map((event) => {
              return (
                <tr key={event.id}>
                  <td>
                    <div className="event-table__event">
                      <img
                        src={event.image}
                        alt={event.name}
                        className="event-table__thumb"
                      />
                      <div>
                        <div className="event-table__name">{event.name}</div>
                        <span className="event-table__organizer">
                          {event.organizer}
                        </span>
                      </div>
                    </div>
                  </td>
                  <td>{event.eventType}</td>
                  <td>{event.location}</td>
                  <td>
                    {formatDate(event.startDate)} - {formatDate(event.endDate)}{" "}
                    <br /> {event.startTime} - {event.endTime}
                  </td>
                  <td>
                    {event.enrolledQuantity} / {event.capacity}
                  </td>
                  <td>
                    <StatusBadge status={getEventStatus(event)} />
                  </td>
                  <td>
                    <div className="event-table__buttons">
                      <Link
                        className="button button--small button--ghost"
                        to={`/admin/events/${event.id}`}
                      >
                        View
                      </Link>
                      <Link
                        className="button button--small button--ghost"
                        to={`/admin/events/${event.id}/edit`}
                      >
                        Edit
                      </Link>
                      <button
                        className="button button--small button--danger"
                        onClick={() => setEventToDelete(event)}
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      {eventToDelete && (
        <ConfirmDialog
          title="Delete this event?"
          message={`Delete "${eventToDelete.name}" 
                      (${eventToDelete.eventType} in ${eventToDelete.location}, 
                      ${formatDate(eventToDelete.startDate)} - ${formatDate(eventToDelete.endDate)} |
                      ${eventToDelete.startTime} - ${eventToDelete.endTime}) will be permanently removed 
                      from the system.`}
          onConfirm={handleConfirmDelete}
          onCancel={handleCancelDelete}
        />
      )}
    </div>
  );
}
