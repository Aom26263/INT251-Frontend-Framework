import { useState } from "react";
import BookingPanel from "./components/BookingPanel";
import GenreFilter from "./components/GenreFilter";
import Header from "./components/Header";
import MovieCard from "./components/MovieCard";
import ShowtimeFilter from "./components/ShowtimeFilter";
import { genres, movies, showtimes } from "./data/movies";
import type { Genre, Movie } from "./types";

function App() {
  const [currentGenre, setCurrentGenre] = useState<Genre>("All");
  const [currentShowtime, setCurrentShowtime] = useState<string>("All");
  function handleSelectGenre(genre: Genre) {
    setCurrentGenre(genre);
  }

  let filterShowtimeMovies: Movie[] = movies;

  if (currentShowtime.includes("Morning")) {
    filterShowtimeMovies = movies.filter(
      (mov) => mov.showtime >= "10.00" && mov.showtime <= "12.00",
    );
  } else if (currentShowtime.includes("Afternoon")) {
    filterShowtimeMovies = movies.filter(
      (mov) => mov.showtime >= "12.01" && mov.showtime <= "17.00",
    );
  } else if (currentShowtime.includes("Evening")) {
    filterShowtimeMovies = movies.filter(
      (mov) => mov.showtime >= "17.01" && mov.showtime <= "22.00",
    );
  }

  let filterGenreMovies: Movie[] = filterShowtimeMovies;

  if (currentGenre !== "All") {
    filterGenreMovies = filterShowtimeMovies.filter(
      (movie) => movie.genre === currentGenre,
    );
  }

  return (
    <div className="app">
      <Header />
      <div className="filters">
        <GenreFilter
          genres={genres}
          currentGenres={currentGenre}
          onSelect={handleSelectGenre}
        />
        <ShowtimeFilter
          showtimes={showtimes}
          currentShowtimes={currentShowtime}
          onSelect={setCurrentShowtime}
        />
      </div>
      <div className="main-layout">
        <div className="movie-grid">
          <p className="no-movies-message">No movies match your selection</p>
          {filterGenreMovies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
        <div className="booking-column">
          <BookingPanel />
        </div>
      </div>
    </div>
  );
}

export default App;
