import { Suspense } from 'solid-js'
import { Greeting } from './greeting.jsx'
import { Movies } from './movies.jsx'

export function App() {
  return (
    <main>
      <Suspense fallback={<p>Loading...</p>}>
        <Greeting />
      </Suspense>
      <Movies />
    </main>
  )
}
