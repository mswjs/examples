import { Component, inject, signal } from '@angular/core'
import { AsyncPipe } from '@angular/common'
import { type Movie } from './models'
import { MovieService } from './movie.service'
import { UserService } from './user.service'

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  imports: [AsyncPipe],
})
export class App {
  private readonly userService = inject(UserService)
  private readonly movieService = inject(MovieService)

  protected readonly user$ = this.userService.getUser()
  protected readonly movies = signal<Array<Movie>>([])

  protected fetchMovies() {
    this.movieService.listMovies().subscribe((response) => {
      this.movies.set(response.data?.movies ?? [])
    })
  }
}
