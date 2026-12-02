
<template>
  <article class="movie-card">

    <!-- Movie poster -->
    <div class="movie-poster-wrapper">

      <img
        v-if="movie.poster"
        :src="withBase(movie.poster)"
        :alt="`${movie.title} movie poster`"
        class="movie-poster"
        loading="lazy"
      />

      <div v-else class="poster-placeholder">
        <span aria-hidden="true">✦</span>
        <span>{{ movie.title }}</span>
      </div>

      <!-- Favourite indicator -->
      <span
        v-if="movie.favourite"
        class="favourite-indicator"
        title="Favourite movie"
        aria-label="Favourite movie"
      >
        ♥
      </span>

    </div>

    <!-- Movie information -->
    <div class="movie-details">

      <h3 class="movie-title">
        {{ movie.title }}
      </h3>

      <p class="movie-meta">
        {{ movie.year }}
        <span v-if="movie.genre?.length">
          · {{ movie.genre.join(', ') }}
        </span>
      </p>

      <!-- Personal rating -->
      <div
        v-if="validRating"
        class="movie-rating"
        role="img"
        :aria-label="`${movie.rating} out of 5 stars`"
      >
        <span
          v-for="star in 5"
          :key="star"
          :class="{ filled: star <= movie.rating }"
          aria-hidden="true"
        >
          {{ star <= movie.rating ? '★' : '☆' }}
        </span>
      </div>

      <!-- Date watched -->
      <p
        v-if="formattedDate"
        class="watched-date"
      >
        Watched {{ formattedDate }}
      </p>

      <!-- Optional reflection -->
      <div
        v-if="movie.reflection"
        class="movie-reflection"
      >
        <span class="reflection-label">
          A little thought...
        </span>

        <p>{{ movie.reflection }}</p>
      </div>

    </div>

  </article>
</template>

<script setup>
import { computed } from 'vue'
import { withBase } from 'vuepress/client'

const props = defineProps({
  movie: {
    type: Object,
    required: true
  }
})

const validRating = computed(() => {
  return Number.isInteger(props.movie.rating)
    && props.movie.rating >= 1
    && props.movie.rating <= 5
})

const formattedDate = computed(() => {
  if (!props.movie.watchedDate) return ''

  const date = new Date(props.movie.watchedDate)

  if (Number.isNaN(date.getTime())) return ''

  return date.toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC'
  })
})
</script>

<style scoped>
.movie-card {
  min-width: 0;
  box-sizing: border-box;
  background: var(--vp-c-bg-alt);
  color: var(--vp-c-text);
  border: 1px solid var(--journal-card-border);
  border-radius: 12px;
  padding: 0.75rem;
  transition: transform 0.2s ease,
              box-shadow 0.2s ease;
}

.movie-card:hover {
  transform: translateY(-4px);
  box-shadow: 3px 4px 0 var(--journal-card-work);
}

/* Movie poster */

.movie-poster-wrapper {
  position: relative;
}

.movie-poster,
.poster-placeholder {
  display: block;
  width: 100%;
  aspect-ratio: 2 / 3;
  object-fit: contain;
  border-radius: 6px;
  background: var(--journal-card-work);
}

.poster-placeholder {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 1rem;
  box-sizing: border-box;
  padding: 1rem;
  text-align: center;
  color: var(--journal-card-text);
  font-family: var(--font-heading);
}

.poster-placeholder span:first-child {
  font-size: 2rem;
}

/* Favourite indicator */

.favourite-indicator {
  position: absolute;
  top: 0.65rem;
  right: 0.65rem;
  display: flex;
  justify-content: center;
  align-items: center;
  width: 32px;
  height: 32px;
  background: var(--journal-pink);
  color: #873C58;
  border-radius: 50%;
  font-size: 1.1rem;
  box-shadow: 0 2px 5px rgba(0, 0, 0, 0.15);
}

/* Movie details */

.movie-details {
  padding: 0.75rem 0.25rem 0.25rem;
}

.movie-card .movie-title {
  font-family: var(--font-heading);
  font-size: 1.15rem;
  line-height: 1.4;
  margin: 0;
  padding: 0;
  border: none;
  color: var(--vp-c-text);
  overflow-wrap: anywhere;
}

.movie-card .movie-meta {
  font-size: 0.8rem;
  line-height: 1.5;
  margin: 0.4rem 0;
  text-align: left;
  opacity: 0.8;
}

/* Rating */

.movie-rating {
  display: flex;
  gap: 0.15rem;
  font-size: 1.2rem;
  color: var(--journal-card-border);
  margin: 0.5rem 0;
}

.movie-rating .filled {
  color: var(--journal-movie-star);
}

/* Date watched */

.movie-card .watched-date {
  font-size: 0.7rem;
  margin: 0.5rem 0;
  text-align: left;
  opacity: 0.75;
}

/* Reflection */

.movie-reflection {
  border-top: 1px solid var(--journal-card-border);
  margin-top: 0.85rem;
  padding-top: 0.75rem;
}

.reflection-label {
  font-size: 0.65rem;
  text-transform: uppercase;
  letter-spacing: 1px;
  color: var(--vp-c-accent);
}

.movie-card .movie-reflection p {
  font-family: var(--font-handwritten);
  font-size: 1.25rem;
  line-height: 1.4;
  margin: 0.35rem 0 0;
  text-align: left;
}

@media (prefers-reduced-motion: reduce) {
  .movie-card {
    transition: none;
  }

  .movie-card:hover {
    transform: none;
  }
}
</style>
