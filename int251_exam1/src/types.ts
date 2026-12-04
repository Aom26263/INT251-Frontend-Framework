export type Genre =
  "All" | "Action" | "Comedy" | "Documentary" | "Fantasy" | "Thriller";

export interface Movie {
  id: number;
  title: string;
  genre: Genre;
  showtime: string;
  price: number;
  seatsLeft: number;
  image: string;
}

export interface BookingItem {
  id: number ;
  movieId: number;
}
