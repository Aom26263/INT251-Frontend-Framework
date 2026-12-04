import LikeCount from "../ui/LikeCount";
import StatusBadge from "../ui/StatusBadge";
import type { EventItem } from "../../types/event";
import { Link } from "react-router";
import { formatDate, getEventStatus } from "../../utils/utility";

export default function EventCard({ event }: { event: EventItem }) {
  return (
    <article className="event-card">
      <div className="event-card__media">
        <img src={event.image} alt={event.name} className="event-card__image" />
        <Link className="event-card__more" to={`/events/${event.id}`}>
          More details <span aria-hidden="true">&rsaquo;</span>
        </Link>
      </div>

      <div className="event-card__body">
        <div className="event-card__title-row">
          <h3 className="event-card__title">{event.name}</h3>
          <LikeCount likes={event.likes} />
        </div>

        <p className="event-card__organizer">Organized by {event.organizer}.</p>

        <div className="event-card__meta">
          <span>
            <span aria-hidden="true">&#128205;</span> {event.location}
          </span>
          <span>
            <span aria-hidden="true">&#128197;</span>{" "}
            {formatDate(event.startDate)} - {formatDate(event.endDate)} |{" "}
            {event.startTime} - {event.endTime}
          </span>
        </div>

        <div className="event-card__footer">
          <span className="event-card__attendees">
            Attendees: <strong>{event.enrolledQuantity}</strong>
          </span>
          <StatusBadge status={getEventStatus(event)} />
        </div>
      </div>
    </article>
  );
}
