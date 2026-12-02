
<template>
  <section
    v-if="latestUpdates.length"
    class="latest-updates"
  >
    <div class="updates-header">
      <h2>Fresh from my corner. ✦</h2>

      <p class="updates-subtitle">
        A little bit of what I've been up to lately.
      </p>
    </div>

    <div class="updates-list">

      <RouterLink
        v-for="item in latestUpdates"
        :key="item.link"
        :to="item.link"
        class="update-card"
      >
        <div
          class="update-symbol"
          :class="`section-${item.section.toLowerCase()}`"
          aria-hidden="true"
        >
          {{ item.symbol }}
        </div>

        <div class="update-content">

          <div class="update-meta">
            <span>{{ item.section }}</span>
            <span aria-hidden="true">·</span>
            <span>{{ formatDate(item.date) }}</span>
          </div>

          <h3 class="update-title">
            {{ item.title }}
          </h3>

        </div>

        <span
          class="update-arrow"
          aria-hidden="true"
        >
          ↗
        </span>

      </RouterLink>

    </div>
  </section>
</template>

<script setup>
import { computed } from 'vue'
import { RouterLink } from 'vue-router'

import { career } from '@temp/career.js'
import { projects } from '@temp/projects.js'
import { studies } from '@temp/studies.js'
import { writings } from '@temp/writings.js'

const latestUpdates = computed(() => {
  const allContent = [
    ...career.map(item => ({
      ...item,
      section: 'Career',
      symbol: '✦'
    })),

    ...projects.map(item => ({
      ...item,
      section: 'Projects',
      symbol: '⌘'
    })),

    ...studies.map(item => ({
      ...item,
      section: 'Studies',
      symbol: '✎'
    })),

    ...writings.map(item => ({
      ...item,
      section: 'Writings',
      symbol: '♡'
    }))
  ]

  return allContent
    .filter(item =>
      item.date &&
      !Number.isNaN(new Date(item.date).getTime())
    )
    .sort((a, b) =>
      new Date(b.date) - new Date(a.date)
    )
    .slice(0, 4)
})

function formatDate(value) {
  return new Date(value).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC'
  })
}
</script>

<style scoped>
.latest-updates {
  margin: 4rem 0 2rem;
}

.latest-updates .updates-header h2 {
  font-family: var(--font-heading);
  font-size: 1.8rem;
  margin: 0;
  padding: 0;
  border: none;
}

.latest-updates .updates-subtitle {
  font-family: var(--font-handwritten);
  font-size: 1.5rem;
  color: var(--vp-c-accent);
  margin: 0.5rem 0 1.5rem;
  text-align: left;
}

.updates-list {
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
}

.update-card {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1rem;
  background: var(--vp-c-bg-alt);
  color: var(--vp-c-text);
  border: 1px solid var(--journal-card-border);
  border-radius: 12px;
  text-decoration: none;
  transition: transform 0.2s ease,
              box-shadow 0.2s ease;
}

.update-card:hover {
  transform: translateY(-3px);
  box-shadow: 3px 3px 0 var(--journal-card-border);
  text-decoration: none;
}

.update-card:focus-visible {
  outline: 2px solid var(--vp-c-accent);
  outline-offset: 3px;
}

.update-symbol {
  display: flex;
  justify-content: center;
  align-items: center;
  width: 44px;
  height: 44px;
  flex-shrink: 0;
  border-radius: 10px;
  font-size: 1.4rem;
  color: var(--journal-card-text);
}

.section-career {
  background: var(--journal-card-work);
}

.section-projects {
  background: var(--journal-scrapbook-yellow);
}

.section-studies {
  background: var(--journal-card-work);
}

.section-writings {
  background: var(--journal-card-love);
}

.update-content {
  flex: 1;
  min-width: 0;
}

.update-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  font-size: 0.75rem;
  color: var(--vp-c-accent);
}

.latest-updates .update-card .update-title {
  font-family: var(--font-heading);
  font-size: 1rem;
  line-height: 1.5;
  margin: 0.25rem 0 0;
  padding: 0;
  border: none;
  color: var(--vp-c-text);
  overflow-wrap: anywhere;
}

.update-arrow {
  color: var(--vp-c-accent);
  font-size: 1.2rem;
  flex-shrink: 0;
}

@media (max-width: 600px) {
  .update-card {
    gap: 0.75rem;
    padding: 0.85rem;
  }

  .update-symbol {
    width: 36px;
    height: 36px;
    font-size: 1.1rem;
  }

  .latest-updates .updates-header h2 {
    font-size: 1.5rem;
  }

  .latest-updates .update-card .update-title {
    font-size: 0.95rem;
  }
}

@media (prefers-reduced-motion: reduce) {
  .update-card {
    transition: none;
  }

  .update-card:hover {
    transform: none;
  }
}
</style>
