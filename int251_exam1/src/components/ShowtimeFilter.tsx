export default function ShowtimeFilter({
  showtimes,
  currentShowtimes,
  onSelect,
}: {
  showtimes: string[];
  currentShowtimes: string;
  onSelect: (showtime: string) => void;
}) {
  return (
    <div className="filter-group">
      <span className="filter-label">Showtime</span>
      <div className="filter-options">
        {showtimes.map((showtime) => (
          <button
            key={showtime}
            className={
              currentShowtimes === showtime
                ? "filter-btn filter-btn-active"
                : "filter-btn"
            } onClick={() => onSelect(showtime)}
          >
            {showtime}
          </button>
        ))}
      </div>
    </div>
  );
}
