import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MovieService } from '../../services/movie';

@Component({
  selector: 'app-favorites',
  imports: [RouterLink],
  templateUrl: './favorites.html',
  styleUrl: './favorites.css'
})
export class Favorites {

  private movieService = inject(MovieService);

  get favorites() {
    return this.movieService.getFavorites();
  }

  removeFavorite(movie: any) {
    this.movieService.toggleFavorite(movie);
  }
}