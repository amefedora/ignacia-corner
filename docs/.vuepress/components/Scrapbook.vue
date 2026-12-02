
<template>
  <section class="scrapbook">

    <div
      v-if="scrapbook.length"
      class="scrapbook-grid"
    >
      <ScrapbookCard
        v-for="item in scrapbook"
        :key="item.id"
        :entry="item"
      />
    </div>

    <div v-else class="scrapbook-empty">
      <span aria-hidden="true">✧</span>
      <p>Little moments are waiting to be collected.</p>
    </div>

    <p
      v-if="scrapbook.length"
      class="scrapbook-footer"
    >
      Little things matter, too. ♡
    </p>

  </section>
</template>

<script setup>
import ScrapbookCard from './ScrapbookCard.vue'
import { scrapbook } from '../data/scrapbook.js'
</script>

<style scoped>
.scrapbook {
  margin: 2.5rem 0;
}

.scrapbook-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 2.5rem 1.5rem;
  align-items: start;
}

.scrapbook-grid > :nth-child(4n + 1) {
  transform: rotate(-1.5deg);
}

.scrapbook-grid > :nth-child(4n + 2) {
  transform: rotate(1deg);
}

.scrapbook-grid > :nth-child(4n + 3) {
  transform: rotate(-0.75deg);
}

.scrapbook-grid > :nth-child(4n + 4) {
  transform: rotate(1.5deg);
}

.scrapbook-grid > :hover {
  transform: translateY(-4px) rotate(0deg);
}

.scrapbook .scrapbook-footer {
  font-family: var(--font-handwritten);
  font-size: 1.5rem;
  color: var(--vp-c-accent);
  text-align: center;
  margin-top: 3rem;
}

.scrapbook-empty {
  padding: 3rem 1rem;
  text-align: center;
}

.scrapbook-empty span {
  font-size: 2rem;
  color: var(--vp-c-accent);
}

.scrapbook-empty p {
  font-family: var(--font-handwritten);
  font-size: 1.4rem;
  text-align: center;
}

@media (max-width: 600px) {
  .scrapbook-grid {
    grid-template-columns: 1fr;
    gap: 2rem;
  }

  .scrapbook-grid > :nth-child(n) {
    transform: none;
  }
}

@media (prefers-reduced-motion: reduce) {
  .scrapbook-grid > :hover {
    transform: none;
  }
}
</style>
