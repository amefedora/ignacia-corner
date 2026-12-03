
<template>
  <section class="chapter-section">

    <h2 class="chapter-heading">
      {{ heading }}
    </h2>

    <div class="chapter-grid">

      <RouterLink
        v-for="(chapter, index) in chapters"
        :key="chapter.link"
        :to="chapter.link"
        class="chapter-card"
        :class="`card-${chapter.color}`"
        >

        <span
          class="chapter-tape"
          aria-hidden="true"
        ></span>

        <div class="chapter-top">
          <span
            class="chapter-symbol"
            aria-hidden="true"
          >
            {{ chapter.symbol }}
          </span>

          <span class="chapter-number">
            {{ String(index + 1).padStart(2, '0') }}
          </span>
        </div>

        <h3 class="chapter-title">
          {{ chapter.title }}
        </h3>

        <p class="chapter-description">
          {{ chapter.description }}
        </p>

        <div class="chapter-footer">
          <span>Explore chapter</span>
          <span
            class="chapter-arrow"
            aria-hidden="true"
          >↗</span>
        </div>

      </RouterLink>

      <div
        v-if="gridNote"
        class="chapter-grid-note"
        >
        <span>{{ gridNote }}</span>
        <span aria-hidden="true">♡</span>
        </div>


    </div>

    <p
      v-if="footer"
      class="chapter-note"
    >
      {{ footer }}
    </p>

  </section>
</template>

<script setup>
import { RouterLink } from 'vue-router'

defineProps({
  heading: {
    type: String,
    default: 'Explore'
  },
  chapters: {
    type: Array,
    default: () => []
  },
  footer: String,
  gridNote: {
    type: String,
    default: ''
  }
})
</script>

<style scoped>
.chapter-section {
  max-width: 1000px;
  margin: 1rem auto 3rem;
  padding: 0 1rem;
}

.chapter-section .chapter-heading {
  font-family: var(--font-handwritten);
  font-size: 1.8rem;
  font-weight: 400;
  text-align: center;
  border: none;
  margin: 0 0 2rem;
  padding: 0;
}

.chapter-grid {
  display: grid;
  grid-template-columns:
    repeat(3, minmax(0, 1fr));
  gap: 1.5rem;
}

.chapter-card {
  position: relative;
  display: flex;
  flex-direction: column;
  min-width: 0;
  box-sizing: border-box;

  padding: 1.5rem;
  border-radius: 8px;

  background: var(--journal-card-work);
  color: var(--journal-card-text);

  box-shadow: 2px 4px 8px rgba(0, 0, 0, 0.08);
  text-decoration: none;

  transition:
    transform 0.25s ease,
    box-shadow 0.25s ease;
}

.card-lavender {
  background: var(--journal-card-work);
}

.card-pink {
  background: var(--journal-card-love);
}

.card-yellow {
  background: var(--journal-scrapbook-yellow);
}

.chapter-tape {
  position: absolute;
  top: -10px;
  left: 50%;
  width: 60px;
  height: 20px;

  background: var(--journal-card-tape);
  opacity: 0.85;
  transform: translateX(-50%) rotate(-4deg);
}

.chapter-card:nth-child(even) .chapter-tape {
  transform: translateX(-50%) rotate(5deg);
}

.chapter-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.chapter-symbol {
  font-size: 1.8rem;
  line-height: 1;
}

.chapter-number {
  font-family: var(--font-handwritten);
  font-size: 1.2rem;
}

.chapter-card .chapter-title {
  font-family: var(--font-heading);
  font-size: 1.65rem;
  margin: 1rem 0 0.5rem;
  padding: 0;
  border: none;
  overflow-wrap: anywhere;
}

.chapter-card .chapter-description {
  font-family: var(--font-body);
  font-size: 0.95rem;
  line-height: 1.6;
  text-align: left;
  margin: 0 0 1.5rem;
}

.chapter-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;

  margin-top: auto;
  font-size: 0.85rem;
}

.chapter-arrow {
  font-size: 1.4rem;
  transition: transform 0.25s ease;
}

.chapter-card:hover {
  transform: translateY(-5px) rotate(-1deg);
  box-shadow: 3px 7px 14px rgba(0, 0, 0, 0.12);
  color: var(--journal-card-text);
  text-decoration: none;
}

.chapter-card:hover .chapter-arrow {
  transform: translate(3px, -3px);
}

.chapter-card:focus-visible {
  outline: 2px solid var(--vp-c-accent);
  outline-offset: 5px;
}

.chapter-section .chapter-note {
  font-family: var(--font-handwritten);
  font-size: 1.4rem;
  text-align: center;
  margin: 2rem 0 0;
}

@media (max-width: 768px) {
  .chapter-grid {
    grid-template-columns:
      repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 500px) {
  .chapter-section {
    padding: 0 0.5rem;
  }

  .chapter-grid {
    grid-template-columns: minmax(0, 1fr);
    gap: 1.75rem;
  }

  .chapter-card {
    padding: 1.25rem;
  }
}

@media (prefers-reduced-motion: reduce) {
  .chapter-card,
  .chapter-arrow {
    transition: none;
  }

  .chapter-card:hover,
  .chapter-card:hover .chapter-arrow {
    transform: none;
  }
}

.chapter-grid a.chapter-card,
.chapter-grid a.chapter-card:hover {
  text-decoration: none;
  color: var(--journal-card-text);
}

.chapter-grid-note {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0.75rem;

  padding: 1.5rem;
  font-family: var(--font-handwritten);
  font-size: 1.7rem;
  line-height: 1.4;
  text-align: center;
  color: var(--vp-c-accent);

  transform: rotate(-5deg);
}

.chapter-grid-note span:last-child {
  font-size: 2rem;
}
</style>
