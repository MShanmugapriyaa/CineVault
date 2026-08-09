import { Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { MovieService } from '../../services/movie';

@Component({
  selector: 'app-movie-details',
  imports: [RouterLink],
  templateUrl: './movie-details.html',
  styleUrl: './movie-details.css'
})
export class MovieDetails {

  private route = inject(ActivatedRoute);
  private movieService = inject(MovieService);

  movieTitle = this.route.snapshot.paramMap.get('id');

  get movie() {
    return this.movieService
      .getMovies()
      .find(movie => movie.title === this.movieTitle);
  }

  toggleFavorite(movie: any) {
    this.movieService.toggleFavorite(movie);
  }

}