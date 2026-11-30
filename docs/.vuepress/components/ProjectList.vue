
<template>
  <section class="project-list">

    <div class="project-filters">

      <div class="filter-group">
        <label for="project-category">Category</label>

        <select id="project-category" v-model="selectedCategory">
          <option value="All">All Categories</option>

          <option
            v-for="category in categories"
            :key="category"
            :value="category"
          >
            {{ category }}
          </option>
        </select>
      </div>

      <div class="filter-group">
        <label for="project-status">Status</label>

        <select id="project-status" v-model="selectedStatus">
          <option value="All">All Statuses</option>

          <option
            v-for="status in statuses"
            :key="status"
            :value="status"
          >
            {{ status }}
          </option>
        </select>
      </div>

      <button
        class="reset-button"
        type="button"
        @click="resetFilters"
      >
        ↻ Reset
      </button>

    </div>

    <p class="project-count">
      Showing {{ filteredProjects.length }} of
      {{ projects.length }} projects
    </p>

    <ProjectCard
      v-for="project in filteredProjects"
      :key="project.link"
      v-bind="project"
    />

    <div
      v-if="filteredProjects.length === 0"
      class="empty-state"
    >
      <span class="empty-symbol">✧</span>
      <h3>No matching projects</h3>
      <p>Try a different combination of filters.</p>

      <button
        class="reset-button"
        type="button"
        @click="resetFilters"
      >
        Clear filters
      </button>
    </div>

  </section>
</template>

<script setup>
import { ref, computed } from 'vue'
import ProjectCard from './ProjectCard.vue'
import { projects } from '@temp/projects.js'

const selectedCategory = ref('All')
const selectedStatus = ref('All')

const categories = computed(() => {
  return [...new Set(
    projects.map(project => project.category)
      .filter(Boolean)
  )].sort()
})

const statuses = computed(() => {
  return [...new Set(
    projects.map(project => project.status)
      .filter(Boolean)
  )].sort()
})

const filteredProjects = computed(() => {
  return projects.filter(project => {
    const matchesCategory =
      selectedCategory.value === 'All' ||
      project.category === selectedCategory.value

    const matchesStatus =
      selectedStatus.value === 'All' ||
      project.status === selectedStatus.value

    return matchesCategory && matchesStatus
  })
})

function resetFilters() {
  selectedCategory.value = 'All'
  selectedStatus.value = 'All'
}
</script>


<style scoped>
.project-filters {
  display: flex;
  align-items: flex-end;
  flex-wrap: wrap;
  gap: 1rem;
  padding: 1.25rem;
  margin: 1.5rem 0;
  background: var(--vp-c-bg-alt);
  border: 1px solid var(--journal-card-border);
  border-radius: 12px;
}

.filter-group {
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
  flex: 1;
  min-width: 140px;
}

.filter-group label {
  font-size: 0.85rem;
  font-weight: 600;
}

.filter-group select,
.reset-button {
  padding: 0.65rem 1rem;
  border: 1px solid var(--journal-card-border);
  border-radius: 8px;
  background: var(--vp-c-bg);
  color: var(--vp-c-text);
  font-family: var(--font-body);
  font-size: 0.9rem;
  cursor: pointer;
}

.reset-button {
  transition: background-color 0.2s ease;
}

.reset-button:hover {
  background: var(--journal-card-work);
}

.project-count {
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
  margin: 0.5rem 0;
}

.empty-state p {
  font-size: 0.95rem;
  opacity: 0.8;
}

@media (max-width: 600px) {
  .filter-group {
    flex-basis: 100%;
  }

  .reset-button {
    width: 100%;
  }
}

.filter-group select {
  appearance: none;
  -webkit-appearance: none;

  padding-right: 2.75rem;

  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%2375538e' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E");

  background-repeat: no-repeat;
  background-position: right 1rem center;
  background-size: 16px;
}
</style>

