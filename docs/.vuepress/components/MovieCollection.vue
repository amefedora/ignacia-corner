
<template>
  <section class="movie-collection">

    <div v-if="movies.length">

      <!-- Collection statistics -->
      <div class="collection-stats">

        <div class="stat-item">
          <span class="stat-number">
            {{ totalMovies }}
          </span>
          <span class="stat-label">
            {{ totalMovies === 1 ? 'Film watched' : 'Films watched' }}
          </span>
        </div>

        <div class="stat-divider"></div>

        <div class="stat-item">
          <span class="stat-number">
            {{ totalFavourites }}
          </span>
          <span class="stat-label">
            {{ totalFavourites === 1 ? 'Favourite' : 'Favourites' }} ♡
          </span>
        </div>

      </div>

      <!-- Movie gallery -->
      <div class="movie-grid">

        <MovieCard
          v-for="movie in sortedMovies"
          :key="movie.id"
          :movie="movie"
        />

      </div>

      <p class="collection-footer">
        Until the next story. ♡
      </p>

    </div>

    <!-- Empty state -->
    <div v-else class="collection-empty">
      <span aria-hidden="true">✧</span>
      <p>More stories are waiting to be discovered.</p>
    </div>

  </section>
</template>

<script setup>
import { computed } from 'vue'
import MovieCard from './MovieCard.vue'
import { movies } from '../data/movies.js'

const totalMovies = computed(() => {
  return movies.length
})

const totalFavourites = computed(() => {
  return movies.filter(movie => movie.favourite).length
})

const sortedMovies = computed(() => {
  return [...movies].sort((a, b) => {
    const dateA = new Date(a.watchedDate).getTime() || 0
    const dateB = new Date(b.watchedDate).getTime() || 0

    return dateB - dateA
  })
})
</script>

<style scoped>
.movie-collection {
  margin: 2rem 0;
}

/* Collection statistics */

.collection-stats {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 2rem;
  background: var(--vp-c-bg-alt);
  border: 1px solid var(--journal-card-border);
  border-radius: 12px;
  padding: 1.25rem;
  margin-bottom: 2rem;
}

.stat-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.25rem;
}

.stat-number {
  font-family: var(--font-heading);
  font-size: 1.8rem;
  color: var(--vp-c-accent);
}

.stat-label {
  font-size: 0.8rem;
  opacity: 0.8;
  text-align: center;
}

.stat-divider {
  width: 1px;
  height: 40px;
  background: var(--journal-card-border);
}

/* Movie gallery */

.movie-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1.5rem;
  align-items: start;
}

/* Footer */

.movie-collection .collection-footer {
  font-family: var(--font-handwritten);
  font-size: 1.5rem;
  color: var(--vp-c-accent);
  text-align: center;
  margin-top: 2.5rem;
}

/* Empty state */

.collection-empty {
  padding: 3rem 1rem;
  text-align: center;
}

.collection-empty span {
  font-size: 2rem;
  color: var(--vp-c-accent);
}

.collection-empty p {
  font-family: var(--font-handwritten);
  font-size: 1.4rem;
  text-align: center;
}

/* Responsive layout */

@media (max-width: 768px) {
  .movie-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 1rem;
  }
}

@media (max-width: 480px) {
  .movie-grid {
    grid-template-columns: 1fr;
  }

  .collection-stats {
    gap: 1rem;
  }
}
</style>
