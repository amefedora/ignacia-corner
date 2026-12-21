
<script setup>
import { ref, computed } from 'vue'
import { withBase } from '@vuepress/client'

const props = defineProps({
  title: {
    type: String,
    required: true
  },
  folder: {
    type: String,
    required: true
  },
  slides: {
    type: Array,
    required: true
  },
  caption: {
    type: String,
    default: ''
  }
})

const currentSlide = ref(0)

const totalSlides = computed(() => props.slides.length)

const imagePath = computed(() => {
  const number = String(currentSlide.value + 1).padStart(2, '0')
  return withBase(`${props.folder}/slide-${number}.webp`)
})

function previousSlide() {
  if (currentSlide.value > 0) {
    currentSlide.value--
  }
}

function nextSlide() {
  if (currentSlide.value < totalSlides.value - 1) {
    currentSlide.value++
  }
}

function goToSlide(index) {
  currentSlide.value = index
}
</script>

<template>
  <figure
    v-if="totalSlides > 0"
    class="slide-carousel"
    :aria-label="title"
  >
    <div class="slide-header">
      <span class="slide-title">✦ {{ title }}</span>

      <span class="slide-counter" aria-live="polite">
        {{ currentSlide + 1 }} / {{ totalSlides }}
      </span>
    </div>

    <div class="slide-frame">
      <img
        :src="imagePath"
        :alt="slides[currentSlide]"
        loading="lazy"
        width="1920"
        height="1080"
      />
    </div>

    <div class="slide-controls">
      <button
        type="button"
        class="slide-arrow"
        aria-label="Previous slide"
        :disabled="currentSlide === 0"
        @click="previousSlide"
      >
        ←
      </button>

      <div class="slide-dots">
        <button
          v-for="(slide, index) in slides"
          :key="index"
          type="button"
          class="slide-dot"
          :class="{ active: currentSlide === index }"
          :aria-label="`Go to slide ${index + 1}`"
          :aria-current="currentSlide === index ? 'true' : undefined"
          @click="goToSlide(index)"
        />
      </div>

      <button
        type="button"
        class="slide-arrow"
        aria-label="Next slide"
        :disabled="currentSlide === totalSlides - 1"
        @click="nextSlide"
      >
        →
      </button>
    </div>

    <a
      class="slide-enlarge"
      :href="imagePath"
      target="_blank"
      rel="noopener noreferrer"
    >
      View full-size slide ↗
    </a>

    <figcaption v-if="caption" class="slide-caption">
      {{ caption }}
    </figcaption>
  </figure>
</template>

<style scoped>
.slide-carousel {
  margin: 2.5rem 0;
  padding: 1rem;
  border: 1px solid var(--vp-c-border);
  border-radius: 12px;
  background: var(--vp-c-bg-alt);
}

.slide-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
  margin-bottom: 1rem;
}

.slide-title {
  font-size: 0.85rem;
  font-weight: 600;
}

.slide-counter {
  font-size: 0.8rem;
  opacity: 0.7;
  white-space: nowrap;
}

.slide-frame {
  aspect-ratio: 16 / 9;
  background: #fff;
  overflow: hidden;
  border: 1px solid var(--vp-c-border);
}

.slide-frame img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: contain;
  margin: 0;
}

.slide-controls {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  margin-top: 1rem;
}

.slide-arrow {
  width: 40px;
  height: 40px;
  flex-shrink: 0;
  border: 1px solid var(--vp-c-border);
  border-radius: 8px;
  background: var(--vp-c-bg);
  color: var(--vp-c-text);
  font-size: 1.2rem;
  cursor: pointer;
}

.slide-arrow:hover:not(:disabled) {
  background: #e9e3f5;
  color: #493d59;
}

.slide-arrow:disabled {
  opacity: 0.3;
  cursor: default;
}

.slide-dots {
  display: flex;
  justify-content: center;
  align-items: center;
  flex-wrap: wrap;
  gap: 2px;
}

.slide-dot {
  display: grid;
  place-items: center;
  width: 24px;
  height: 28px;
  padding: 0;
  border: none;
  background: transparent;
  cursor: pointer;
}

.slide-dot::before {
  content: '';
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #c8bfd8;
}

.slide-dot.active::before {
  background: #897495;
  transform: scale(1.3);
}

.slide-arrow:focus-visible,
.slide-dot:focus-visible {
  outline: 2px solid #897495;
  outline-offset: 2px;
}

.slide-enlarge {
  display: block;
  margin-top: 0.75rem;
  text-align: center;
  font-size: 0.8rem;
}

.slide-caption {
  margin-top: 1rem;
  text-align: center;
  font-size: 0.85rem;
  font-style: italic;
  opacity: 0.75;
}

@media (max-width: 480px) {
  .slide-carousel {
    padding: 0.65rem;
  }

  .slide-title {
    font-size: 0.75rem;
  }

  .slide-arrow {
    width: 36px;
    height: 36px;
  }
}
</style>
