import type { EventInput, EventType } from "../../types/event";
import { Form, useActionData, useNavigate, useNavigation } from "react-router";
import type { EventFormErrors } from "../../actions/eventActions";

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={`${id}-error`} className="field__error" role="alert">
      {message}
    </p>
  );
}

export default function EventForm({
  event,
  eventTypes,
}: {
  event: EventInput | null;
  eventTypes: EventType[];
}) {
  const navigate = useNavigate();
  const navigation = useNavigation();
  const isSaving = navigation.state === "submitting";
  const mode = event ? "edit" : "create";

  const actionData = useActionData() as
    | { errors?: EventFormErrors }
    | undefined;
  const errors = actionData?.errors ?? {};
  const hasErrors = Object.keys(errors).length > 0;
  const invalid = (key: keyof EventFormErrors) =>
    errors[key]
      ? { "aria-invalid": true, "aria-describedby": `${key}-error` }
      : {};

  return (
    <Form className="event-form" method="post" noValidate>
      {hasErrors && (
        <div className="alert alert--error" role="alert">
          Please fix the highlighted fields before saving.
        </div>
      )}

      <section className="event-form__section">
        <h2>General information</h2>

        <div className="field">
          <label htmlFor="name">Event name</label>
          <input
            id="name"
            name="name"
            placeholder="e.g. Rock Night Festival"
            defaultValue={event?.name ?? ""}
            {...invalid("name")}
          />
          <FieldError id="name" message={errors.name} />
        </div>

        <div className="field-row">
          <div className="field">
            <label htmlFor="eventType">Event type</label>
            <select
              id="eventType"
              name="eventType"
              defaultValue={event?.eventType ?? ""}
              {...invalid("eventType")}
            >
              <option value="">Select a type</option>
              {eventTypes?.map((eventType) => (
                <option key={eventType.id} value={eventType.name}>
                  {eventType.name}
                </option>
              ))}
            </select>
            <FieldError id="eventType" message={errors.eventType} />
          </div>

          <div className="field">
            <label htmlFor="organizer">Organizer</label>
            <input
              id="organizer"
              name="organizer"
              placeholder="e.g. Live Nation Thailand"
              defaultValue={event?.organizer ?? ""}
              {...invalid("organizer")}
            />
            <FieldError id="organizer" message={errors.organizer} />
          </div>
        </div>

        <div className="field">
          <label htmlFor="description">Description</label>
          <textarea
            id="description"
            name="description"
            rows={4}
            placeholder="Describe what happens at this event"
            defaultValue={event?.description ?? ""}
            {...invalid("description")}
          />
          <FieldError id="description" message={errors.description} />
        </div>

        <div className="field">
          <label htmlFor="image">Image URL</label>
          <input
            id="image"
            name="image"
            placeholder="https://..."
            defaultValue={event?.image ?? ""}
            {...invalid("image")}
          />
          <FieldError id="image" message={errors.image} />
        </div>
      </section>

      <section className="event-form__section">
        <h2>Location</h2>

        <div className="field-row">
          <div className="field">
            <label htmlFor="location">City</label>
            <input
              id="location"
              name="location"
              placeholder="e.g. Bangkok"
              defaultValue={event?.location ?? ""}
              {...invalid("location")}
            />
            <FieldError id="location" message={errors.location} />
          </div>

          <div className="field">
            <label htmlFor="venue">Venue</label>
            <input
              id="venue"
              name="venue"
              placeholder="e.g. Rajamangala Stadium"
              defaultValue={event?.venue ?? ""}
              {...invalid("venue")}
            />
            <FieldError id="venue" message={errors.venue} />
          </div>
        </div>
      </section>

      <section className="event-form__section">
        <h2>Schedule</h2>

        <div className="field-row">
          <div className="field">
            <label htmlFor="startDate">Start date</label>
            <input
              id="startDate"
              name="startDate"
              type="date"
              defaultValue={event?.startDate ?? ""}
              {...invalid("startDate")}
            />
            <FieldError id="startDate" message={errors.startDate} />
          </div>

          <div className="field">
            <label htmlFor="endDate">End date</label>
            <input
              id="endDate"
              name="endDate"
              type="date"
              defaultValue={event?.endDate ?? ""}
              {...invalid("endDate")}
            />
            <FieldError id="endDate" message={errors.endDate} />
          </div>
        </div>

        <div className="field-row">
          <div className="field">
            <label htmlFor="startTime">Start time</label>
            <input
              id="startTime"
              name="startTime"
              type="time"
              defaultValue={event?.startTime ?? ""}
              {...invalid("startTime")}
            />
            <FieldError id="startTime" message={errors.startTime} />
          </div>

          <div className="field">
            <label htmlFor="endTime">End time</label>
            <input
              id="endTime"
              name="endTime"
              type="time"
              defaultValue={event?.endTime ?? ""}
              {...invalid("endTime")}
            />
            <FieldError id="endTime" message={errors.endTime} />
          </div>
        </div>
      </section>

      <section className="event-form__section">
        <h2>Registration</h2>

        <div className="field-row">
          <div className="field">
            <label htmlFor="capacity">Capacity</label>
            <input
              id="capacity"
              name="capacity"
              type="number"
              defaultValue={event?.capacity ?? 0}
              {...invalid("capacity")}
            />
            <FieldError id="capacity" message={errors.capacity} />
          </div>

          <div className="field">
            <label htmlFor="enrolledQuantity">Enrolled quantity</label>
            <input
              id="enrolledQuantity"
              name="enrolledQuantity"
              type="number"
              defaultValue={event?.enrolledQuantity ?? 0}
              {...invalid("enrolledQuantity")}
            />
            <FieldError
              id="enrolledQuantity"
              message={errors.enrolledQuantity}
            />
          </div>
        </div>

        <div className="field-row">
          <div className="field">
            <label htmlFor="registrationDeadline">Registration deadline</label>
            <input
              id="registrationDeadline"
              name="registrationDeadline"
              type="date"
              defaultValue={event?.registrationDeadline ?? ""}
              {...invalid("registrationDeadline")}
            />
            <FieldError
              id="registrationDeadline"
              message={errors.registrationDeadline}
            />
          </div>

          <div className="field">
            <label htmlFor="likes">Likes</label>
            <input
              id="likes"
              name="likes"
              type="number"
              defaultValue={event?.likes ?? 0}
              {...invalid("likes")}
            />
            <FieldError id="likes" message={errors.likes} />
          </div>
        </div>
      </section>

      <div className="event-form__actions">
        <button
          type="button"
          className="button button--ghost"
          onClick={() => navigate(-1)}
        >
          Cancel
        </button>
        <button
          type="submit"
          className="button button--primary"
          disabled={isSaving}
        >
          {mode == "create" ? "Create event" : "Save changes"}
        </button>
      </div>
    </Form>
  );
}
