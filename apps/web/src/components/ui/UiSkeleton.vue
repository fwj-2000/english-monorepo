<template>
  <div class="ui-skeleton" :class="`ui-skeleton-${variant}`" aria-hidden="true">
    <template v-if="variant === 'lines'">
      <div v-for="index in lines" :key="index" class="ui-skeleton-line"></div>
    </template>
    <template v-else>
      <div v-for="index in count" :key="index" class="ui-skeleton-card">
        <div class="ui-skeleton-image"></div>
        <div class="ui-skeleton-content">
          <div class="ui-skeleton-line ui-skeleton-title"></div>
          <div class="ui-skeleton-line"></div>
          <div class="ui-skeleton-line ui-skeleton-short"></div>
        </div>
      </div>
    </template>
  </div>
</template>

<script setup lang="ts">
  withDefaults(
    defineProps<{
      variant?: 'lines' | 'cards'
      lines?: number
      count?: number
    }>(),
    {
      variant: 'cards',
      lines: 5,
      count: 3,
    }
  )
</script>

<style scoped>
  .ui-skeleton {
    width: 100%;
  }

  .ui-skeleton-lines {
    display: flex;
    flex-direction: column;
    gap: 10px;
  }

  .ui-skeleton-card {
    border: 1px solid var(--rw-border);
    border-radius: var(--rw-radius-lg);
    background: var(--rw-card);
    overflow: hidden;
  }

  .ui-skeleton-image {
    height: 160px;
    background: linear-gradient(
      110deg,
      var(--rw-border) 8%,
      color-mix(in srgb, var(--rw-border) 50%, var(--rw-card)) 24%,
      var(--rw-border) 44%
    );
    background-size: 200% 100%;
    animation: ui-skeleton 1.2s ease-in-out infinite;
  }

  .ui-skeleton-content {
    display: grid;
    gap: 12px;
    padding: 18px;
  }

  .ui-skeleton-line {
    height: 12px;
    border-radius: 4px;
    background: var(--rw-border);
    animation: ui-skeleton 1.2s ease-in-out infinite;
  }

  .ui-skeleton-title {
    width: 70%;
    height: 16px;
  }

  .ui-skeleton-short {
    width: 45%;
  }

  @keyframes ui-skeleton {
    0% {
      background-position: 100% 0;
    }

    100% {
      background-position: -100% 0;
    }
  }
</style>
