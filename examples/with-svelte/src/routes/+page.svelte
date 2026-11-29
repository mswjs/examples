<script lang="ts">
  import { onMount } from 'svelte';
  import type { PageProps } from './$types';

  interface Movie {
    id: string;
    title: string;
  }

  let { data }: PageProps = $props();
  let movies = $state<Array<Movie>>([]);

  onMount(async () => {
    const response = await fetch('http://localhost/api/graphql', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        query: `
          query ListMovies {
            movies {
              id
              title
            }
          }
        `
      })
    });
    const result: { data: { movies: Array<Movie> } } = await response.json();

    movies = result.data.movies;
  });
</script>

<p>Hello, {data.user.firstName}!</p>

<ul>
  {#each movies as movie (movie.id)}
    <li>{movie.title}</li>
  {/each}
</ul>
