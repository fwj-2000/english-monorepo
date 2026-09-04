<template>
  <header class="ui-page-header">
    <div>
      <p v-if="eyebrow" class="ui-page-eyebrow">{{ eyebrow }}</p>
      <h1 class="ui-page-title">{{ title }}</h1>
      <p v-if="description" class="ui-page-description">{{ description }}</p>
    </div>
    <div v-if="$slots.actions" class="ui-page-actions">
      <slot name="actions" />
    </div>
  </header>
</template>

<script setup lang="ts">
  withDefaults(
    defineProps<{
      eyebrow?: string
      title: string
      description?: string
    }>(),
    {
      eyebrow: undefined,
      description: undefined,
    }
  )
</script>

<style scoped>
  .ui-page-header {
    display: flex;
    align-items: flex-end;
    justify-content: space-between;
    gap: 24px;
    margin-bottom: 34px;
  }

  .ui-page-eyebrow {
    margin: 0 0 8px;
    color: var(--rw-sienna);
    font-family: var(--font-read-sans);
    font-size: 11px;
    font-weight: 500;
    line-height: 1.4;
    text-transform: uppercase;
  }

  .ui-page-title {
    margin: 0;
    color: var(--rw-ink);
    font-family: var(--font-read-serif);
    font-size: 40px;
    font-weight: 700;
    line-height: 1.2;
  }

  .ui-page-description {
    max-width: 640px;
    margin: 10px 0 0;
    color: var(--rw-muted);
    font-family: var(--font-read-sans);
    font-size: 15px;
    font-weight: 300;
    line-height: 1.7;
  }

  .ui-page-actions {
    display: flex;
    align-items: center;
    gap: 8px;
    flex-shrink: 0;
  }

  @media (max-width: 700px) {
    .ui-page-header {
      align-items: flex-start;
      flex-direction: column;
    }

    .ui-page-title {
      font-size: 32px;
    }

    .ui-page-actions {
      width: 100%;
    }
  }
</style>
