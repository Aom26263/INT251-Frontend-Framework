import { useNavigate } from "react-router";
import type { EventItem } from "../../types/event";
import LikeCount from "../ui/LikeCount";
import StatusBadge from "../ui/StatusBadge";
import {
  formatDate,
  getEventStatus,
  availableSeats,
} from "../../utils/utility";

export default function EventDetailCard({ event }: { event: EventItem }) {
  const seats = availableSeats(event);
  const navigate = useNavigate();
  return (
    <article className="detail-card">
      <div className="detail-card__media">
        <img
          src={event.image}
          alt={event.name}
          className="detail-card__image"
        />
      </div>

      <div className="detail-card__content">
        <header className="detail-card__header">
          <div>
            <span className="detail-card__type">{event.eventType}</span>
            <h1>{event.name}</h1>
            <p className="detail-card__organizer">
              Organized by {event.organizer}
            </p>
          </div>
          <div className="detail-card__header-side">
            <LikeCount likes={event.likes} />
            <StatusBadge status={getEventStatus(event)} />
          </div>
        </header>

        <div className="detail-card__facts">
          <div className="fact">
            <span className="fact__label">Location</span>
            <span className="fact__value">{event.location}</span>
            <span className="fact__hint">{event.venue}</span>
          </div>
          <div className="fact">
            <span className="fact__label">Starts</span>
            <span className="fact__value">{formatDate(event.startDate)}</span>
            <span className="fact__hint">
              {event.startTime} - {event.endTime}
            </span>
          </div>
          <div className="fact">
            <span className="fact__label">Ends</span>
            <span className="fact__value">{formatDate(event.endDate)}</span>
            <span className="fact__hint">
              {event.startTime} - {event.endTime}
            </span>
          </div>
          <div className="fact">
            <span className="fact__label">Registration deadline</span>
            <span className="fact__value">{event.registrationDeadline}</span>
          </div>
        </div>

        <div className="detail-card__seats">
          <div className="detail-card__seats-head">
            <span>
              {event.enrolledQuantity} / {event.capacity} seats taken
            </span>
            <strong>{seats} available</strong>
          </div>
        </div>

        <section className="detail-card__description">
          <h2>About this event</h2>
          <p>{event.description}</p>
        </section>

        <p className="detail-card__summary">
          {event.name} is a {event.eventType.toLowerCase()} in {event.location}{" "}
          taking place on {formatDate(event.startDate)} -{" "}
          {formatDate(event.endDate)}.
        </p>

        <div className="detail-card__actions">
          <button type="button" className="button button--primary">
            {seats == 0 ? "Sold Out" : "Book tickets"}
          </button>
          <button className="button button--ghost" onClick={() => navigate(-1)}>
            Back to events
          </button>
        </div>
      </div>
    </article>
  );
}
