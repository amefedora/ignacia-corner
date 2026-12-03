---
title: What I Love
description: A little space for the things that make life feel a little more like mine.
sidebar: false
---

<script setup>
import OverviewHero from '../.vuepress/components/OverviewHero.vue'
import ChapterCards from '../.vuepress/components/ChapterCards.vue'

const chapters = [
  {
    title: 'Writings',
    description: 'Thoughts, feelings, and little pieces of life turned into words.',
    symbol: '✎',
    color: 'pink',
    link: '/what-i-love/writings/'
  },
  {
    title: 'Music',
    description: 'The songs and playlists that soundtrack my everyday life.',
    symbol: '♫',
    color: 'lavender',
    link: '/what-i-love/music/'
  },
  {
    title: 'Bookshelf',
    description: 'Stories I have read, words I want to keep, and lessons that stay with me.',
    symbol: '❋',
    color: 'yellow',
    link: '/what-i-love/bookshelf/'
  },
  {
    title: 'Movies',
    description: 'Stories that stay with me long after the credits roll.',
    symbol: '☆',
    color: 'lavender',
    link: '/what-i-love/movies/'
  },
  {
    title: 'Everything Else',
    description: 'Little moments, random thoughts, and everything in between.',
    symbol: '♡',
    color: 'pink',
    link: '/what-i-love/everything-else/'
  }
]
</script>

<OverviewHero
  chapter="chapter two —"
  title="What I Love."
  description="A little space for the things that make life feel a little more like mine."
  note="there is joy in the little things."
  image="/images/overview/what-i-love.jpeg"
  imageAlt="A little moment from my everyday life"
  imageCaption="collecting little joys."
  theme="love"
/>

<ChapterCards
  heading="a few of my favourite things ♡"
  :chapters="chapters"
  gridNote="life is made of little things."
  footer="more than just the things I do. ♡"
/>
