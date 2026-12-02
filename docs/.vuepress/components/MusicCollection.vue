
<template>
  <div class="music-collection">

    <section class="music-section">
      <h2>My Playlists</h2>

      <p class="section-description">
        A collection of sounds for different
        moods and moments.
      </p>

      <div class="playlist-grid">

    <article
        v-for="playlist in playlists"
        :key="playlist.id"
        class="playlist-card"
        >
        <div class="playlist-label">
            <span>MY PLAYLIST</span>
            <span aria-hidden="true">♫</span>
        </div>

        <h3 class="playlist-title">
            {{ playlist.title }}
        </h3>

        <p
            v-if="playlist.description"
            class="playlist-description"
        >
            {{ playlist.description }}
        </p>

        <SpotifyEmbed
            :title="playlist.title"
            :url="playlist.url"
            type="playlist"
        />
    </article>

      </div>
    </section>

    <section class="music-section">
      <h2>On Repeat</h2>

      <p class="section-description">
        Songs I can't seem to stop listening
        to lately.
      </p>

      <div class="song-list">

        <article
            v-for="(song, index) in onRepeat"
            :key="song.id"
            class="song-card"
        >
            <div class="song-label">
            <span>
                TRACK {{ String(index + 1).padStart(2, '0') }}
            </span>

            <span aria-hidden="true">♫</span>
            </div>

            <SpotifyEmbed
            :title="song.title"
            :url="song.url"
            type="track"
            />
        </article>

        </div>
    </section>

  </div>
</template>

<script setup>
import SpotifyEmbed from './SpotifyEmbed.vue'
import { playlists, onRepeat } from '../data/music.js'
</script>

<style scoped>
.music-section {
  margin: 2rem 0;
}

.music-collection .section-description {
  font-family: var(--font-handwritten);
  font-size: 1.4rem;
  color: var(--vp-c-accent);
  text-align: left;
}

.playlist-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1.5rem;
  margin-top: 1.5rem;
}

.song-list {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  margin-top: 1.5rem;
}

.song-card {
  min-width: 0;
  box-sizing: border-box;
  background: var(--vp-c-bg-alt);
  color: var(--vp-c-text);
  border: 1px solid var(--journal-card-border);
  border-radius: 16px;
  padding: 1rem;
  box-shadow: 3px 3px 0 var(--journal-card-work);
  transition: transform 0.2s ease;
}

.song-card:hover {
  transform: translateY(-3px);
}

.song-label {
  display: flex;
  justify-content: space-between;
  align-items: center;
  color: var(--vp-c-accent);
  font-size: 0.7rem;
  font-weight: 600;
  letter-spacing: 1.5px;
  margin-bottom: 0.75rem;
}

@media (prefers-reduced-motion: reduce) {
  .song-card {
    transition: none;
  }

  .song-card:hover {
    transform: none;
  }
}


@media (max-width: 768px) {
  .playlist-grid {
    grid-template-columns: 1fr;
  }
}

.playlist-card {
  min-width: 0;
  box-sizing: border-box;
  background: var(--vp-c-bg-alt);
  color: var(--vp-c-text);
  border: 1px solid var(--journal-card-border);
  border-radius: 16px;
  padding: 1.25rem;
  box-shadow: 3px 3px 0 var(--journal-card-work);
  transition: transform 0.2s ease;
}

.playlist-card:hover {
  transform: translateY(-3px);
}

.playlist-label {
  display: flex;
  justify-content: space-between;
  align-items: center;
  color: var(--vp-c-accent);
  font-size: 0.7rem;
  font-weight: 600;
  letter-spacing: 1.5px;
  margin-bottom: 0.75rem;
}

.music-collection .playlist-card .playlist-title {
  font-family: var(--font-heading);
  font-size: 1.35rem;
  line-height: 1.4;
  margin: 0;
  padding: 0;
  border: none;
}

.music-collection .playlist-card .playlist-description {
  font-family: var(--font-handwritten);
  font-size: 1.3rem;
  line-height: 1.4;
  color: var(--vp-c-accent);
  margin: 0.25rem 0 1rem;
  padding: 0;
  text-align: left;
}

.playlist-card .spotify-embed {
  margin-top: 0.75rem;
}

@media (prefers-reduced-motion: reduce) {
  .playlist-card {
    transition: none;
  }

  .playlist-card:hover {
    transform: none;
  }
}
</style>
