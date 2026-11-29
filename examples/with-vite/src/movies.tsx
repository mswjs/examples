import { createSignal, For, onMount } from 'solid-js'

interface Movie {
  title: string
}

interface ListMoviesResult {
  data: {
    movies: Array<Movie>
  }
}

async function fetchMovies(): Promise<Array<Movie>> {
  const response = await fetch('http://localhost/api/graphql', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      query: `
        query ListMovies {
          movies {
            title
          }
        }
      `,
    }),
  })
  const result: ListMoviesResult = await response.json()

  return result.data.movies
}

/**
 * Fetches the movies on the client once the component mounts.
 */
export function Movies() {
  const [movies, setMovies] = createSignal<Array<Movie>>([])

  onMount(async () => {
    setMovies(await fetchMovies())
  })

  return (
    <ul>
      <For each={movies()}>{(movie) => <li>{movie.title}</li>}</For>
    </ul>
  )
}
