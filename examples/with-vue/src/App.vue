<script setup lang="ts">
import { onMounted, ref } from 'vue'

interface User {
  firstName: string
  lastName: string
}

interface Movie {
  title: string
}

const user = ref<User | null>(null)
const movies = ref<Array<Movie>>([])

async function getUser() {
  const response = await fetch('http://localhost/api/user')
  user.value = await response.json()
}

async function listMovies() {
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
  const result = await response.json()
  movies.value = result.data.movies
}

onMounted(getUser)
</script>

<template>
  <div>
    <p v-if="user">Hello, {{ user.firstName }}!</p>
    <div>
      <ul>
        <li v-for="movie in movies" :key="movie.title">{{ movie.title }}</li>
      </ul>
      <button @click="listMovies">Fetch movies</button>
    </div>
  </div>
</template>
