
<template>
  <section class="journal-hero">

    <!-- Decorative doodles -->
    <div class="hero-decorations" aria-hidden="true">
      <span class="doodle doodle-star">✧</span>
      <span class="doodle doodle-sun">✳</span>
      <span class="doodle doodle-heart">♡</span>
      <span class="doodle doodle-sparkle">✦</span>
    </div>

    <!-- Main introduction -->
    <div class="hero-content">
      <p class="hero-greeting">
        oh, hello there!
      </p>

      <h1 class="hero-title">
        Ignacia's
        <span class="hero-highlight">
          Corner.
          <svg
            class="hero-underline"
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
        </span>
      </h1>

      <p class="hero-description">
        A little corner of the internet for
        everything I build, learn, and love.
      </p>

      <p class="hero-note">
        a work in progress, just like me.
      </p>
    </div>

    <!-- Left scrapbook -->
    <div class="hero-left">

      <RouterLink
        to="/what-i-do/"
        class="polaroid photo-desk"
      >
        <span class="photo-tape" aria-hidden="true"></span>

        <img
          :src="withBase('/images/home/study-desk.jpeg')"
          alt="My study and working desk"
          width="600"
          height="600"
        />

        <span class="photo-caption">
          where ideas begin ↗
        </span>
      </RouterLink>

      <div class="hero-sticky-note">
        <span>stay curious.</span>
        <span>keep creating.</span>
        <span aria-hidden="true">✦</span>
      </div>

    </div>

    <!-- Right scrapbook -->
    <div class="hero-right">

      <figure class="polaroid photo-me">
        <span class="photo-tape" aria-hidden="true"></span>

        <video
          :src="withBase('/images/home/me.mp4')"
          :poster="withBase('/images/home/me.jpg')"
          autoplay
          :muted="true"
          loop
          playsinline
          width="480"
          height="600"
          aria-label="A short video of me"
          controls
        ></video>

        <img
          class="portrait-fallback"
          :src="withBase('/images/home/me.jpg')"
          alt="A photograph of me"
          width="480"
          height="600"
        />

        <figcaption class="photo-caption">
          the human behind it
        </figcaption>
      </figure>

      <RouterLink
        to="/what-i-love/everything-else/"
        class="polaroid photo-moment"
      >
        <span class="photo-tape" aria-hidden="true"></span>

        <img
          :src="withBase('/images/home/little-moment.jpeg')"
          alt="A little moment from my everyday life"
          width="600"
          height="450"
        />

        <span class="photo-caption">
          little things in life ↗
        </span>
      </RouterLink>

    </div>

  </section>
</template>

<script setup>
import { withBase } from 'vuepress/client'
import { RouterLink } from 'vue-router'
</script>

<style scoped>
/* =========================
   MAIN HERO LAYOUT
   ========================= */

.journal-hero {
  position: relative;
  display: grid;
  grid-template-columns:
    minmax(0, 1fr)
    minmax(0, 2.2fr)
    minmax(0, 1fr);
  grid-template-areas: "left content right";
  align-items: center;
  gap: 2rem;

  width: 100%;
  max-width: 1100px;
  box-sizing: border-box;
  margin: 0 auto;
  padding: 3rem 1.5rem 2rem;

  text-align: center;
  color: var(--vp-c-text);
}

.hero-content {
  grid-area: content;
  position: relative;
  min-width: 0;
}

.hero-left {
  grid-area: left;
}

.hero-right {
  grid-area: right;
}

.hero-left,
.hero-right {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2rem;
  min-width: 0;
}

/* =========================
   ORIGINAL HERO TYPOGRAPHY
   ========================= */

.hero-content .hero-greeting {
  font-family: var(--font-handwritten);
  font-size: 2rem;
  margin: 0 0 1rem;
  text-align: center;
}

.hero-content .hero-title {
  font-family: var(--font-heading);
  font-size: clamp(3rem, 6.5vw, 5.5rem);
  font-weight: 700;
  line-height: 1.05;
  margin: 0;
  padding: 0;
  border: none;
}

.hero-title .hero-highlight {
  display: block;
  position: relative;
  width: fit-content;
  margin: 0 auto;
}

.hero-underline {
  position: absolute;
  bottom: -15px;
  left: 0;
  width: 100%;
  height: 25px;
  color: var(--journal-pink);
  pointer-events: none;
}

.hero-content .hero-description {
  max-width: 450px;
  margin: 2rem auto 1rem;
  font-family: var(--font-body);
  font-size: 1.1rem;
  line-height: 1.7;
  text-align: center;
}

.hero-content .hero-note {
  font-family: var(--font-handwritten);
  font-size: 1.4rem;
  margin: 1rem 0 0;
  text-align: center;
}

/* =========================
   POLAROID PHOTOGRAPHS
   ========================= */

.polaroid {
  position: relative;
  display: block;
  width: 100%;
  max-width: 200px;
  box-sizing: border-box;
  padding: 9px 9px 12px;
  margin: 0;

  background: var(--journal-photo-paper, #ffffff);
  color: var(--vp-c-text);

  border-radius: 2px;
  box-shadow: 3px 5px 12px rgba(0, 0, 0, 0.12);

  text-decoration: none;
  transform: rotate(var(--rotation, 0deg));

  transition:
    transform 0.25s ease,
    box-shadow 0.25s ease;
}

.polaroid img {
  display: block;
  width: 100%;
  height: auto;
  aspect-ratio: 1 / 1;
  object-fit: cover;
  border-radius: 1px;
}

.photo-desk {
  --rotation: -9deg;
}

.photo-me {
  --rotation: 8deg;
}

.photo-me img {
  aspect-ratio: 4 / 5;
}

.photo-moment {
  --rotation: -7deg;
  max-width: 165px;
}

.photo-moment img {
  aspect-ratio: 4 / 3;
}

.photo-caption {
  display: block;
  font-family: var(--font-handwritten);
  font-size: 1.25rem;
  line-height: 1.2;
  text-align: center;
  margin-top: 0.6rem;
}

.photo-tape {
  position: absolute;
  z-index: 1;
  top: -10px;
  left: 50%;

  width: 60px;
  height: 21px;

  background: var(--journal-card-tape);
  opacity: 0.85;
  transform: translateX(-50%) rotate(-5deg);
  pointer-events: none;
}

.photo-me .photo-tape {
  background: var(--journal-pink);
}

.photo-moment .photo-tape {
  background: var(--journal-lavender);
}

.polaroid:hover {
  transform: translateY(-5px) rotate(0deg);
  box-shadow: 4px 8px 18px rgba(0, 0, 0, 0.15);
  text-decoration: none;
  color: var(--vp-c-text);
}

a.polaroid:focus-visible {
  outline: 2px solid var(--vp-c-accent);
  outline-offset: 5px;
}

/* =========================
   STICKY NOTE
   ========================= */

.hero-sticky-note {
  width: 100%;
  max-width: 150px;
  box-sizing: border-box;
  padding: 1.25rem 0.75rem;

  background: var(--journal-scrapbook-yellow);
  color: var(--journal-card-text);

  font-family: var(--font-handwritten);
  font-size: 1.4rem;
  line-height: 1.35;

  box-shadow: 3px 4px 8px rgba(0, 0, 0, 0.08);
  transform: rotate(6deg);
  transition: transform 0.25s ease;
}

.hero-sticky-note span {
  display: block;
}

.hero-sticky-note span:last-child {
  margin-top: 0.5rem;
}

.hero-sticky-note:hover {
  transform: rotate(0deg);
}

/* =========================
   DECORATIVE DOODLES
   ========================= */

.hero-decorations {
  position: absolute;
  inset: 0;
  pointer-events: none;
}

.doodle {
  position: absolute;
  font-size: 2rem;
  line-height: 1;
}

.doodle-star {
  top: 15%;
  left: 27%;
  color: var(--journal-card-text);
  transform: rotate(-15deg);
}

.doodle-sun {
  top: 8%;
  right: 25%;
  font-size: 2.5rem;
  color: var(--journal-card-tape);
  animation: float 4s ease-in-out infinite;
}

.doodle-heart {
  bottom: 15%;
  right: 25%;
  color: var(--journal-pink);
  transform: rotate(15deg);
}

.doodle-sparkle {
  bottom: 18%;
  left: 25%;
  color: var(--journal-lavender);
}

@keyframes float {
  0%, 100% {
    transform: translateY(0);
  }

  50% {
    transform: translateY(-8px);
  }
}

/* =========================
   TABLET AND MOBILE
   ========================= */

@media (max-width: 900px) {
  .journal-hero {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    grid-template-areas:
      "content content content"
      "left left right";
    gap: 2rem 1rem;
    max-width: 650px;
    padding: 2rem 1rem;
  }

  .hero-left,
  .hero-right {
    display: contents;
  }

  .hero-sticky-note {
    display: none;
  }

  .polaroid {
    align-self: center;
    justify-self: center;
    max-width: 160px;
  }

  .photo-me {
    --rotation: 3deg;
  }

  .photo-caption {
    font-size: 1rem;
  }

  .doodle-star {
    top: 10%;
    left: 5%;
  }

  .doodle-sun {
    top: 5%;
    right: 5%;
  }

  .doodle-heart,
  .doodle-sparkle {
    display: none;
  }
}

@media (max-width: 600px) {
  .journal-hero {
    gap: 1.5rem 0.5rem;
    padding: 2rem 0.5rem 1rem;
  }

  .hero-content .hero-title {
    font-size: clamp(2.7rem, 12vw, 4rem);
  }

  .hero-content .hero-greeting {
    font-size: 1.7rem;
  }

  .hero-content .hero-description {
    font-size: 1rem;
  }

  .hero-content .hero-note {
    font-size: 1.2rem;
  }

  .polaroid {
    padding: 5px 5px 8px;
  }

  .photo-caption {
    font-size: 0.95rem;
  }

  .photo-tape {
    width: 35px;
    height: 14px;
    top: -7px;
  }

  .doodle {
    font-size: 1.3rem;
  }

  .doodle-sun {
    font-size: 1.8rem;
  }
}

/* =========================
   ACCESSIBILITY
   ========================= */

@media (prefers-reduced-motion: reduce) {
  .doodle-sun {
    animation: none;
  }

  .polaroid,
  .hero-sticky-note {
    transition: none;
  }

  .polaroid:hover {
    transform: rotate(var(--rotation, 0deg));
  }

  .hero-sticky-note:hover {
    transform: rotate(6deg);
  }
}

.photo-me video {
  display: block;
  width: 100%;
  height: auto;
  aspect-ratio: 4 / 5;
  object-fit: cover;
  border-radius: 1px;
}

.photo-me .portrait-fallback {
  display: none;
}

@media (prefers-reduced-motion: reduce) {
  .photo-me video {
    display: none;
  }

  .photo-me .portrait-fallback {
    display: block;
  }
}
</style>
