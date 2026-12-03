---
title: What I Do
description: A little space to document my professional and learning journey.
sidebar: false
---

<script setup>
import OverviewHero from '../.vuepress/components/OverviewHero.vue'
import ChapterCards from '../.vuepress/components/ChapterCards.vue'

const chapters = [
  {
    title: 'Studies',
    description: "Things I'm learning, questions I'm exploring, and ideas I'm trying to understand.",
    symbol: '✎',
    color: 'lavender',
    link: '/what-i-do/studies/'
  },
  {
    title: 'Career',
    description: 'Stories, milestones, and lessons from my professional journey.',
    symbol: '✦',
    color: 'yellow',
    link: '/what-i-do/career/'
  },
  {
    title: 'Projects',
    description: 'Turning curiosity and ideas into something real.',
    symbol: '⌘',
    color: 'pink',
    link: '/what-i-do/projects/'
  }
]
</script>

<OverviewHero
  chapter="chapter one —"
  title="What I Do."
  description="A little space to document my professional and learning journey."
  note="always a student of something."
  image="/images/overview/what-i-do.jpeg"
  imageAlt="A moment from my professional and learning journey"
  imageCaption="always figuring things out."
  theme="work"
/>

<ChapterCards
  heading="three little chapters of my journey"
  :chapters="chapters"
  footer="learning, building, becoming. ✦"
/>
