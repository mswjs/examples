import { Injectable, inject } from '@angular/core'
import { HttpClient } from '@angular/common/http'
import { type Movie } from './models'

interface GraphQLResponse<T> {
  data?: T
}

@Injectable({
  providedIn: 'root',
})
export class MovieService {
  private readonly http = inject(HttpClient)

  listMovies() {
    return this.http.post<GraphQLResponse<{ movies: Array<Movie> }>>(
      'http://localhost/api/graphql',
      {
        query: `
          query ListMovies {
            movies {
              title
            }
          }
        `,
      },
    )
  }
}
