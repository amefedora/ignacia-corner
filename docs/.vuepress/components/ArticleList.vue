
<template>
  <section class="article-list">

    <p v-if="articles.length" class="article-count">
      {{ articles.length }}
      {{ articles.length === 1 ? 'article' : 'articles' }}
    </p>

    <ArticleCard
      v-for="article in articles"
      :key="article.link"
      :title="article.title"
      :description="article.description"
      :category="article.category"
      :tags="article.tags"
      :link="article.link"
      :date="article.date"
      :readingTime="article.readingTime"
    />

    <div v-if="articles.length === 0" class="empty-state">
      <span class="empty-symbol">✧</span>
      <h3>Nothing written here yet.</h3>
      <p>A little something is coming soon.</p>
    </div>

  </section>
</template>

<script setup>
import ArticleCard from './ArticleCard.vue'

defineProps({
  articles: {
    type: Array,
    default: () => []
  }
})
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
</style>
