
<template>
  <article class="article-card">

    <div class="article-header">
      <span class="article-category">
        {{ category }}
      </span>

      <span class="article-symbol" aria-hidden="true">
        ✦
      </span>
    </div>

    

    <h2 class="article-title">
      {{ title }}
    </h2>

    <div class="article-meta" v-if="formattedDate || readingTime">
      <span v-if="formattedDate">
        {{ formattedDate }}
      </span>

      <span
        v-if="formattedDate && readingTime"
        aria-hidden="true"
      >
        ·
      </span>

      <span v-if="readingTime">
        {{ readingTime }} min read
      </span>
    </div>

    <p class="article-description">
      {{ description }}
    </p>

    <div v-if="tags.length" class="article-tags">
      <span
        v-for="tag in tags"
        :key="tag"
        class="article-tag"
      >
        {{ tag }}
      </span>
    </div>

    <div class="article-footer">
      <RouterLink :to="link" class="article-link">
        Read story →
      </RouterLink>
    </div>

  </article>
</template>


<script setup>
import { computed } from 'vue'
import { RouterLink } from 'vue-router'

const props = defineProps({
  title: String,
  description: String,
  category: String,
  link: String,
  date: String,
  readingTime: Number,
  tags: {
    type: Array,
    default: () => []
  }
})

const formattedDate = computed(() => {
  if (!props.date) return ''

  const date = new Date(props.date)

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
.article-card {
  background: var(--vp-c-bg-alt);
  color: var(--vp-c-text);
  border: 1px solid var(--journal-card-border);
  border-radius: 16px;
  padding: 1.5rem;
  margin: 1.5rem 0;
  transition: transform 0.2s ease,
              box-shadow 0.2s ease;
}

.article-card:hover {
  transform: translateY(-3px);
  box-shadow: 4px 4px 0 var(--journal-card-border);
}

.article-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.article-category {
  font-size: 0.8rem;
  font-weight: 600;
  color: var(--vp-c-accent);
}

.article-symbol {
  font-size: 1.5rem;
  color: var(--vp-c-accent);
}

.article-card .article-title {
  font-family: var(--font-heading);
  font-size: 1.6rem;
  line-height: 1.4;
  margin: 0.75rem 0;
  padding: 0;
  border: none;
}

.article-card .article-description {
  font-size: 0.95rem;
  line-height: 1.7;
  text-align: left;
}

.article-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin: 1rem 0;
}

.article-tag {
  background: var(--journal-card-work);
  color: var(--journal-card-text);
  padding: 0.3rem 0.75rem;
  border-radius: 20px;
  font-size: 0.75rem;
}

.article-footer {
  border-top: 1px solid var(--vp-c-divider);
  padding-top: 1rem;
  margin-top: 1.25rem;
}

.article-link {
  color: var(--vp-c-accent);
  font-size: 0.9rem;
  font-weight: 700;
}

@media (max-width: 600px) {
  .article-card {
    padding: 1.25rem;
  }

  .article-card .article-title {
    font-size: 1.35rem;
  }
}

@media (prefers-reduced-motion: reduce) {
  .article-card {
    transition: none;
  }

  .article-card:hover {
    transform: none;
  }
}

.article-meta {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.5rem;
  font-size: 0.8rem;
  color: var(--vp-c-text);
  opacity: 0.75;
  margin: 0.5rem 0 1rem;
}
</style>
