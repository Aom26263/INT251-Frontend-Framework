import type { Genre } from "../types";

export default function GenreFilter({
  genres,
  currentGenres,
  onSelect,
}: {
  genres: Genre[];
  currentGenres: Genre;
  onSelect: (genre: Genre) => void;
}) {
  return (
    <div className="filter-group">
      <span className="filter-label">Genre</span>
      <div className="filter-options">
        {genres.map((genre) => (
          <button
            key={genre}
            className={
              currentGenres === genre
                ? "filter-btn filter-btn-active"
                : "filter-btn"
            }
            onClick={() => onSelect(genre)}
          >
            {genre}
          </button>
        ))}
      </div>
    </div>
  );
}
