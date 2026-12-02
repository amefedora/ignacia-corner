
<template>
  <div class="spotify-embed">

    <iframe
      v-if="embedUrl"
      :src="embedUrl"
      :title="title"
      width="100%"
      :height="type === 'playlist' ? 352 : 152"
      loading="lazy"
      allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
      allowfullscreen
    ></iframe>

    <p v-else class="invalid-link">
      Spotify link is not available.
    </p>

  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  title: String,
  url: String,
  type: {
    type: String,
    default: 'playlist'
  }
})

const embedUrl = computed(() => {
  try {
    const url = new URL(props.url)

    if (url.hostname !== 'open.spotify.com') {
      return ''
    }

    const parts = url.pathname
      .split('/')
      .filter(Boolean)

    const index = parts.indexOf(props.type)

    if (index === -1 || !parts[index + 1]) {
      return ''
    }

    const id = parts[index + 1]

    if (!/^[a-zA-Z0-9]+$/.test(id)) {
      return ''
    }

    return `https://open.spotify.com/embed/${props.type}/${id}`
  } catch {
    return ''
  }
})
</script>

<style scoped>
.spotify-embed {
  width: 100%;
  min-width: 0;
}

.spotify-embed iframe {
  display: block;
  border: none;
  border-radius: 12px;
}

.spotify-embed .invalid-link {
  font-size: 0.85rem;
  opacity: 0.7;
  text-align: center;
}
</style>
