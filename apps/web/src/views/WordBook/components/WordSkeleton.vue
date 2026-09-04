<template>
  <div class="word-skeleton">
    <UiSkeleton variant="lines" :lines="5" />
  </div>
</template>

<script setup lang="ts">
  import UiSkeleton from '@/components/ui/UiSkeleton.vue'
</script>

<style scoped>
  .word-skeleton {
    padding: 24px;
    border: 1px solid var(--rw-border);
    border-radius: var(--rw-radius-lg);
    background: var(--rw-card);
  }
</style>
