import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class MovieService {

  movies = [
    {
      title: 'Inception',
      rating: 8.8,
      image: 'https://image.tmdb.org/t/p/w500/oYuLEt3zVCKq57qu2F8dT7NIa6f.jpg',
      favorite: false,
      description: 'A skilled thief enters the dreams of others to steal valuable secrets.'
    },
    {
      title: 'Interstellar',
      rating: 8.7,
      image: 'https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg',
      favorite: false,
      description: 'A team travels through space in search of a new home for humanity.'
    },
    {
      title: 'The Dark Knight',
      rating: 9.0,
      image: 'https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg',
      favorite: false,
      description: 'A masked hero faces a dangerous criminal who threatens Gotham City.'
    },
    {
      title: 'Avatar',
      rating: 7.8,
      image: 'https://image.tmdb.org/t/p/w500/kyeqWdyUXW608qlYkRqosgbbJyK.jpg',
      favorite: false,
      description: 'A former marine becomes part of an alien world and discovers a new way of life.'
    },
     {
      title: 'Dark Warrirors',
      rating: 4.2,
      image: 'https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg',
      favorite: false,
      description: 'A masked warrior faces a dwar who threatens Emperor.'
    },
  ];

  getMovies() {
    return this.movies;
  }

  toggleFavorite(movie: any) {
    movie.favorite = !movie.favorite;
  }

  getFavorites() {
    return this.movies.filter(movie => movie.favorite);
  }

}