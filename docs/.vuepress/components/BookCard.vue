
<template>
  <article class="book-card">

    <div class="book-cover">

      <img
        v-if="cover"
        :src="withBase(cover)"
        :alt="`${title} book cover`"
        loading="lazy"
      />

      <div v-else class="book-placeholder">
        <span class="book-symbol">✧</span>
        <span class="placeholder-title">
          {{ title }}
        </span>
        <span class="placeholder-author">
          {{ author }}
        </span>
      </div>

    </div>

    <div class="book-details">
        <h3 class="book-title">{{ title }}</h3>

        <p class="book-author">{{ author }}</p>

        <p v-if="genre" class="book-genre">
            {{ genre }}
        </p>

        <span v-if="status" class="book-status">
            {{ status }}
        </span>

        <RouterLink
            v-if="link"
            :to="link"
            class="book-link"
            >
            Read my reflection →
        </RouterLink>
    </div>

  </article>
</template>


<script setup>
import { withBase } from 'vuepress/client'
import { RouterLink } from 'vue-router'

defineProps({
  title: String,
  author: String,
  cover: String,
  genre: String,
  status: String,
  link: String
})
</script>


<style scoped>
.book-card {
  min-width: 0;
  transition: transform 0.2s ease;
}

.book-card:hover {
  transform: translateY(-4px);
}

.book-cover {
  aspect-ratio: 2 / 3;
  overflow: hidden;
  border-radius: 4px 10px 10px 4px;
  background: var(--journal-card-work);
  box-shadow: 4px 4px 0 var(--journal-card-border);
}

.book-cover img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.book-placeholder {
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  padding: 1rem;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 0.75rem;
  text-align: center;
  color: var(--journal-card-text);
  border-left: 5px solid rgba(0, 0, 0, 0.12);
}

.book-symbol {
  font-size: 2rem;
}

.placeholder-title {
  font-family: var(--font-heading);
  font-size: 1.2rem;
  overflow-wrap: anywhere;
}

.placeholder-author {
  font-size: 0.75rem;
}

.book-details {
  padding-top: 0.75rem;
}

.book-card .book-title {
  font-family: var(--font-heading);
  font-size: 1rem;
  line-height: 1.4;
  margin: 0.25rem 0;
  padding: 0;
  border: none;
}

.book-card .book-author,
.book-card .book-genre {
  font-size: 0.8rem;
  margin: 0.25rem 0;
  text-align: left;
  opacity: 0.75;
}

.book-status {
  display: inline-block;
  background: var(--journal-card-love);
  color: var(--journal-card-text);
  border-radius: 20px;
  padding: 0.3rem 0.75rem;
  font-size: 0.7rem;
  margin-top: 0.5rem;
}

@media (prefers-reduced-motion: reduce) {
  .book-card {
    transition: none;
  }

  .book-card:hover {
    transform: none;
  }
}

.book-link {
  display: block;
  margin-top: 0.75rem;
  font-size: 0.8rem;
  font-weight: 600;
  color: var(--vp-c-accent);
}

.book-link:hover {
  text-decoration: underline;
}
</style>
