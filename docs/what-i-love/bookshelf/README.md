
# My Bookshelf

A little collection of books, thoughts, and stories that stay with me.

<script setup>
import BookShelf from '../../.vuepress/components/BookShelf.vue'
import { bookshelf } from '@temp/bookshelf.js'
</script>

<BookShelf :books="bookshelf" />
