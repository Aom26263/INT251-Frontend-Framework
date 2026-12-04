import type { EventStatus } from "../../types/event";

interface StatusBadgeProps {
  status: EventStatus;
  className?: string;
}

export default function StatusBadge({
  status,
  className = "",
}: StatusBadgeProps) {
  return (
    <span
      className={`status-badge status-badge--${status.kind} ${className}`.trim()}
    >
      {status.label}
    </span>
  );
}
