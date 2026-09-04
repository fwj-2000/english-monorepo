<template>
  <div class="course-skeleton-grid">
    <UiSkeleton v-for="index in 6" :key="index" variant="cards" />
  </div>
</template>

<script setup lang="ts">
  import UiSkeleton from '@/components/ui/UiSkeleton.vue'
</script>

<style scoped>
  .course-skeleton-grid {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 20px;
  }

  @media (max-width: 1000px) {
    .course-skeleton-grid {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
  }

  @media (max-width: 640px) {
    .course-skeleton-grid {
      grid-template-columns: minmax(0, 1fr);
    }
  }
</style>
