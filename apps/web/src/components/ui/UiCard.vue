<template>
  <section :class="['ui-card', `ui-card-${padding}`, { 'ui-card-hover': hover }]">
    <slot />
  </section>
</template>

<script setup lang="ts">
  withDefaults(
    defineProps<{
      padding?: 'none' | 'md' | 'lg'
      hover?: boolean
    }>(),
    {
      padding: 'md',
      hover: false,
    }
  )
</script>

<style scoped>
  .ui-card {
    border: 1px solid var(--rw-border);
    border-radius: var(--rw-radius-lg);
    background: var(--rw-card);
    color: var(--rw-ink);
    box-shadow: var(--rw-shadow-sm);
  }

  .ui-card-none {
    padding: 0;
  }

  .ui-card-md {
    padding: 20px;
  }

  .ui-card-lg {
    padding: 28px;
  }

  .ui-card-hover {
    transition:
      box-shadow 0.2s ease,
      transform 0.2s ease,
      border-color 0.2s ease;
  }

  .ui-card-hover:hover {
    border-color: color-mix(in srgb, var(--rw-green) 30%, var(--rw-border));
    box-shadow: var(--rw-shadow-md);
    transform: translateY(-2px);
  }
</style>
