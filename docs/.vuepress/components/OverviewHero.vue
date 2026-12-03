
<template>
  <section
    class="overview-hero"
    :class="`theme-${theme}`"
  >
    <div class="overview-content">

      <p class="chapter-label">
        {{ chapter }}
      </p>

      <h1 class="overview-title">
        {{ title }}

        <svg
          class="overview-underline"
          viewBox="0 0 300 25"
          aria-hidden="true"
        >
          <path
            d="M5 10 Q140 28 295 5"
            fill="none"
            stroke="currentColor"
            stroke-width="6"
            stroke-linecap="round"
          />
        </svg>
      </h1>

      <p class="overview-description">
        {{ description }}
      </p>

      <p class="overview-note">
        {{ note }}
      </p>

    </div>

    <div class="overview-visual">

      <span
        class="overview-star"
        aria-hidden="true"
      >✧</span>

      <figure class="overview-polaroid">

        <span
          class="overview-tape"
          aria-hidden="true"
        ></span>

        <img
          :src="withBase(image)"
          :alt="imageAlt"
          width="600"
          height="450"
        />

        <figcaption>
          {{ imageCaption }}
        </figcaption>

      </figure>

      <span
        class="overview-sparkle"
        aria-hidden="true"
      >✳</span>

    </div>
  </section>
</template>

<script setup>
import { withBase } from 'vuepress/client'

defineProps({
  chapter: String,
  title: String,
  description: String,
  note: String,
  image: String,
  imageAlt: String,
  imageCaption: String,
  theme: {
    type: String,
    default: 'work'
  }
})
</script>

<style scoped>
.overview-hero {
  --overview-accent: var(--journal-lavender);

  display: grid;
  grid-template-columns:
    minmax(0, 2fr)
    minmax(0, 1fr);

  align-items: center;
  gap: 2rem;
  padding: 3rem 1rem 2rem;
  margin: 0 auto;
  max-width: 1000px;
}

.theme-love {
  --overview-accent: var(--journal-pink);
}

.overview-content {
  min-width: 0;
}

.overview-content .chapter-label {
  font-family: var(--font-handwritten);
  font-size: 1.7rem;
  margin: 0 0 0.75rem;
  color: var(--vp-c-accent);
  text-align: left;
}

.overview-content .overview-title {
  position: relative;
  width: fit-content;
  font-family: var(--font-heading);
  font-size: clamp(2rem, 4.5vw, 3.5rem);
  font-weight: 700;
  line-height: 1.1;
  margin: 0;
  padding: 0;
  border: none;
}

.overview-underline {
  position: absolute;
  bottom: -15px;
  left: 0;
  width: 100%;
  height: 25px;
  color: var(--overview-accent);
  pointer-events: none;
}

.overview-content .overview-description {
  font-family: var(--font-body);
  font-size: 1.05rem;
  line-height: 1.8;
  margin: 2rem 0 1rem;
  text-align: left;
}

.overview-content .overview-note {
  font-family: var(--font-handwritten);
  font-size: 1.4rem;
  color: var(--vp-c-accent);
  text-align: left;
  margin: 1rem 0 0;
}

.overview-visual {
  position: relative;
  display: flex;
  justify-content: center;
  min-width: 0;
  padding: 1rem;
}

.overview-polaroid {
  position: relative;
  box-sizing: border-box;
  width: 100%;
  max-width: 260px;
  padding: 10px 10px 14px;
  margin: 0;

  background: var(--journal-photo-paper, #fff);
  box-shadow: 3px 5px 12px rgba(0, 0, 0, 0.12);

  transform: rotate(7deg);
  transition: transform 0.25s ease;
}

.overview-polaroid:hover {
  transform: rotate(0deg) translateY(-4px);
}

.overview-polaroid img {
  display: block;
  width: 100%;
  height: auto;
  aspect-ratio: 4 / 3;
  object-fit: cover;
}

.overview-polaroid figcaption {
  font-family: var(--font-handwritten);
  font-size: 1.2rem;
  text-align: center;
  line-height: 1.3;
  margin-top: 0.6rem;
}

.overview-tape {
  position: absolute;
  z-index: 1;
  top: -10px;
  left: 50%;
  width: 65px;
  height: 22px;
  background: var(--journal-card-tape);
  opacity: 0.85;
  transform: translateX(-50%) rotate(-5deg);
}

.overview-star {
  position: absolute;
  top: 0;
  left: 0;
  font-size: 2rem;
  color: var(--overview-accent);
}

.overview-sparkle {
  position: absolute;
  bottom: 0;
  right: 0;
  font-size: 2rem;
  color: var(--journal-card-tape);
}

@media (max-width: 768px) {
  .overview-hero {
    grid-template-columns: minmax(0, 1fr);
    gap: 1.5rem;
    padding: 2rem 0.5rem;
  }

  .overview-content {
    text-align: center;
  }

  .overview-content .overview-title {
    margin: 0 auto;
  }

  .overview-content .chapter-label,
  .overview-content .overview-description,
  .overview-content .overview-note {
    text-align: center;
  }

  .overview-polaroid {
    max-width: 220px;
  }

  .overview-visual {
    max-width: 300px;
    width: 100%;
    box-sizing: border-box;
    margin: 0 auto;
  }
}

@media (prefers-reduced-motion: reduce) {
  .overview-polaroid {
    transition: none;
  }

  .overview-polaroid:hover {
    transform: rotate(7deg);
  }
}
</style>
