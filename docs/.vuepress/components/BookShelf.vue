
<template>
  <section class="bookshelf">

    <BookCard
        v-for="book in books"
        :key="book.link || book.id"
        :title="book.title"
        :author="book.author"
        :cover="book.cover"
        :genre="book.genre"
        :status="book.status"
        :link="book.link"
    />

  </section>
</template>

<script setup>
import BookCard from './BookCard.vue'

defineProps({
  books: {
    type: Array,
    default: () => []
  }
})
</script>

<style scoped>
.bookshelf {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 2rem;
  margin: 2rem 0;
}

@media (max-width: 768px) {
  .bookshelf {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 1.5rem;
  }
}

@media (max-width: 380px) {
  .bookshelf {
    grid-template-columns: 1fr;
  }
}
</style>
