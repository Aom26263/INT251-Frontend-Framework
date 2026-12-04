import type { Movie } from "../types";

export default function MovieCard({movie} : {movie: Movie}) {
  return (
    <div className="movie-card" key={movie.id}>
      <img className="movie-poster" src={movie.image} alt={movie.title} />
      <div className="movie-info">
        <h3 className="movie-title">{movie.title}</h3>
        <p className="movie-meta">{movie.genre}</p>
        <p className="movie-meta">Showtime: {movie.showtime}</p>
        <p className="movie-meta">Price : {movie.price}</p>
        <p className="movie-seats">{movie.seatsLeft} seats left</p>
        <button className="book-btn">Book</button>
      </div>
    </div>
  )
}