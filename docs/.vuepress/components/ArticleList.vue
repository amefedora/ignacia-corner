

<template>
  <section class="article-list">

    <div v-if="articles.length" class="article-filters">

      <div class="filter-group">
        <label>
          Search articles
          <input
            v-model="searchQuery"
            type="search"
            placeholder="Search by title, topic, or tag..."
          />
        </label>
      </div>

      <div class="filter-row">
        <div class="filter-group">
          <label>
            Category
            <select v-model="selectedCategory">
              <option value="All">
                All categories
              </option>

              <option
                v-for="category in categories"
                :key="category"
                :value="category"
              >
                {{ category }}
              </option>
            </select>
          </label>
        </div>

        <button
          class="reset-button"
          @click="resetFilters"
        >
          Reset
        </button>
      </div>

    </div>

    <p v-if="articles.length" class="article-count">
      {{ filteredArticles.length }} of
      {{ articles.length }}
      {{ articles.length === 1 ? 'article' : 'articles' }}
    </p>

    <ArticleCard
      v-for="article in filteredArticles"
      :key="article.link"
      :title="article.title"
      :description="article.description"
      :category="article.category"
      :tags="article.tags"
      :link="article.link"
      :date="article.date"
      :readingTime="article.readingTime"
    />

    <div
      v-if="articles.length === 0"
      class="empty-state"
    >
      <span class="empty-symbol">✧</span>
      <h3>Nothing written here yet.</h3>
      <p>A little something is coming soon.</p>
    </div>

    <div
      v-else-if="filteredArticles.length === 0"
      class="empty-state"
    >
      <span class="empty-symbol">✧</span>
      <h3>No matching articles.</h3>
      <p>Try another keyword or category.</p>

      <button
        class="reset-button"
        @click="resetFilters"
      >
        Clear filters
      </button>
    </div>

  </section>
</template>



<script setup>
import { ref, computed } from 'vue'
import ArticleCard from './ArticleCard.vue'

const props = defineProps({
  articles: {
    type: Array,
    default: () => []
  }
})

const searchQuery = ref('')
const selectedCategory = ref('All')

const categories = computed(() => {
  return [...new Set(
    props.articles
      .map(article => article.category)
      .filter(Boolean)
  )].sort()
})

const filteredArticles = computed(() => {
  const query = searchQuery.value
    .trim()
    .toLowerCase()

  return props.articles.filter(article => {
    const searchableText = [
      article.title,
      article.description,
      article.category,
      ...(article.tags || [])
    ].join(' ').toLowerCase()

    const matchesSearch =
      searchableText.includes(query)

    const matchesCategory =
      selectedCategory.value === 'All' ||
      article.category === selectedCategory.value

    return matchesSearch && matchesCategory
  })
})

function resetFilters() {
  searchQuery.value = ''
  selectedCategory.value = 'All'
}
</script>


<style scoped>
.article-list {
  margin: 1.5rem 0;
}

.article-count {
  font-size: 0.85rem;
  opacity: 0.7;
}

.empty-state {
  text-align: center;
  padding: 3rem 1rem;
}

.empty-symbol {
  font-size: 2.5rem;
  color: var(--vp-c-accent);
}

.empty-state h3 {
  font-family: var(--font-heading);
  margin: 0.5rem 0;
}

.empty-state p {
  font-family: var(--font-handwritten);
  font-size: 1.4rem;
  text-align: center;
  opacity: 0.8;
}


.article-filters {
  background: var(--vp-c-bg-alt);
  border: 1px solid var(--journal-card-border);
  border-radius: 12px;
  padding: 1.25rem;
  margin-bottom: 1.5rem;
}

.filter-group {
  flex: 1;
  min-width: 0;
}

.filter-group label {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  font-size: 0.85rem;
  font-weight: 600;
}

.filter-group input,
.filter-group select {
  box-sizing: border-box;
  width: 100%;
  padding: 0.75rem 1rem;
  border: 1px solid var(--journal-card-border);
  border-radius: 8px;
  background: var(--vp-c-bg);
  color: var(--vp-c-text);
  font-family: var(--font-body);
  font-size: 0.9rem;
}

.filter-group select {
  appearance: none;
  -webkit-appearance: none;
  padding-right: 2.75rem;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%2375538e' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: right 1rem center;
  background-size: 16px;
}

.filter-row {
  display: flex;
  align-items: flex-end;
  gap: 1rem;
  margin-top: 1rem;
}

.reset-button {
  padding: 0.75rem 1.25rem;
  border: 1px solid var(--journal-card-border);
  border-radius: 8px;
  background: transparent;
  color: var(--vp-c-text);
  font-family: var(--font-body);
  font-size: 0.9rem;
  cursor: pointer;
}

.reset-button:hover {
  background: var(--journal-card-work);
  color: var(--journal-card-text);
}

.filter-group input:focus-visible,
.filter-group select:focus-visible,
.reset-button:focus-visible {
  outline: 2px solid var(--vp-c-accent);
  outline-offset: 2px;
}

@media (max-width: 600px) {
  .filter-row {
    flex-direction: column;
    align-items: stretch;
  }

  .reset-button {
    width: 100%;
  }
}

</style>
