<template>
  <span :class="['ui-badge', `ui-badge-${tone}`]"><slot /></span>
</template>

<script setup lang="ts">
  withDefaults(
    defineProps<{
      tone?: 'default' | 'green' | 'sienna' | 'blue' | 'danger'
    }>(),
    {
      tone: 'default',
    }
  )
</script>

<style scoped>
  .ui-badge {
    display: inline-flex;
    align-items: center;
    min-height: 22px;
    padding: 3px 8px;
    border: 1px solid var(--rw-border);
    border-radius: 5px;
    background: var(--rw-card);
    color: var(--rw-ink);
    font-family: var(--font-read-sans);
    font-size: 11px;
    font-weight: 500;
    line-height: 1.4;
    white-space: nowrap;
  }

  .ui-badge-green {
    border-color: color-mix(in srgb, var(--rw-green) 28%, var(--rw-border));
    background: var(--rw-green-light);
    color: var(--rw-green);
  }

  .ui-badge-sienna {
    border-color: color-mix(in srgb, var(--rw-sienna) 28%, var(--rw-border));
    background: var(--rw-sienna-soft);
    color: var(--rw-sienna);
  }

  .ui-badge-blue {
    border-color: color-mix(in srgb, var(--rw-info) 28%, var(--rw-border));
    background: var(--rw-info-bg);
    color: var(--rw-info);
  }

  .ui-badge-danger {
    border-color: color-mix(in srgb, var(--rw-danger) 28%, var(--rw-border));
    background: var(--rw-danger-bg);
    color: var(--rw-danger);
  }
</style>
