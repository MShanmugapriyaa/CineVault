import { Component, inject, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { MovieService } from './services/movie';


@Component({
  selector: 'app-root',
  imports: [RouterOutlet, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {


  private movieService = inject(MovieService);
  movies = this.movieService.getMovies();

  searchText = '';

  get filteredMovies() {
    return this.movies.filter(movie => movie.title.toLowerCase().includes(this.searchText.toLowerCase()))
  }

  toggleFavorite(movie: any) {
    movie.favorite = !movie.favorite
  }

}
