
<template>
  <article
    class="scrapbook-card"
    :class="[
      `card-${entry.type}`,
      `color-${entry.color || 'lavender'}`
    ]"
  >

    <!-- Decorative washi tape -->
    <span
      class="scrapbook-tape"
      aria-hidden="true"
    ></span>

    <!-- Photo card -->
    <template v-if="entry.type === 'photo'">

      <img
        v-if="entry.image"
        :src="withBase(entry.image)"
        :alt="entry.alt || entry.caption || 'Scrapbook photograph'"
        class="scrapbook-image"
        loading="lazy"
      />

      <div v-else class="photo-placeholder">
        <span aria-hidden="true">✧</span>
        <span>A little moment</span>
      </div>

      <p class="photo-caption">
        {{ entry.caption }}
      </p>

    </template>

    <!-- Note card -->
    <template v-else-if="entry.type === 'note'">

      <div class="note-header">
        <span>{{ entry.category }}</span>
        <span aria-hidden="true">✦</span>
      </div>

      <h3 class="note-title">
        {{ entry.title }}
      </h3>

      <p class="note-content">
        {{ entry.content }}
      </p>

    </template>

    <!-- Shared date -->
    <p v-if="entry.date" class="entry-date">
      {{ entry.date }}
    </p>

  </article>
</template>

<script setup>
import { withBase } from 'vuepress/client'

defineProps({
  entry: {
    type: Object,
    required: true
  }
})
</script>

<style scoped>
.scrapbook-card {
  position: relative;
  box-sizing: border-box;
  min-width: 0;
  padding: 1.25rem;
  border-radius: 4px;
  box-shadow: 3px 4px 8px rgba(0, 0, 0, 0.08);
  transition: transform 0.25s ease;
}

.scrapbook-card:hover {
  transform: translateY(-4px) rotate(0deg);
}

/* Washi tape */

.scrapbook-tape {
  position: absolute;
  top: -10px;
  left: 50%;
  width: 65px;
  height: 22px;
  background: var(--tape-color);
  opacity: 0.8;
  transform: translateX(-50%) rotate(-5deg);
  pointer-events: none;
}

/* Colour variants */

.color-yellow {
  --note-color: var(--journal-scrapbook-yellow);
  --tape-color: var(--journal-yellow);
}

.color-pink {
  --note-color: var(--journal-card-love);
  --tape-color: var(--journal-pink);
}

.color-lavender {
  --note-color: var(--journal-card-work);
  --tape-color: var(--journal-lavender);
}

/* Photo cards */

.card-photo {
  background: var(--journal-photo-paper);
  color: var(--vp-c-text);
  padding: 0.85rem;
}

.scrapbook-image,
.photo-placeholder {
  display: block;
  width: 100%;
  aspect-ratio: 4 / 3;
  object-fit: cover;
  border-radius: 2px;
}

.photo-placeholder {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  background: var(--note-color);
  color: var(--journal-card-text);
  font-family: var(--font-handwritten);
  font-size: 1.4rem;
}

.photo-placeholder span:first-child {
  font-size: 2rem;
}

.scrapbook-card .photo-caption {
  font-family: var(--font-handwritten);
  font-size: 1.5rem;
  line-height: 1.4;
  margin: 0.75rem 0 0.25rem;
  text-align: center;
}

/* Note cards */

.card-note {
  background: var(--note-color);
  color: var(--journal-card-text);
}

.note-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.7rem;
  text-transform: uppercase;
  letter-spacing: 1px;
}

.scrapbook-card .note-title {
  font-family: var(--font-heading);
  font-size: 1.3rem;
  line-height: 1.4;
  margin: 0.75rem 0;
  padding: 0;
  border: none;
  color: inherit;
}

.scrapbook-card .note-content {
  font-family: var(--font-handwritten);
  font-size: 1.4rem;
  line-height: 1.5;
  margin: 0.5rem 0;
  text-align: left;
}

/* Shared metadata */

.scrapbook-card .entry-date {
  font-size: 0.7rem;
  line-height: 1.4;
  opacity: 0.7;
  margin: 0.75rem 0 0.25rem;
  text-align: center;
}

@media (prefers-reduced-motion: reduce) {
  .scrapbook-card {
    transition: none;
  }

  .scrapbook-card:hover {
    transform: none;
  }
}
</style>
