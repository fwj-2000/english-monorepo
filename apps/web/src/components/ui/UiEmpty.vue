<template>
  <div class="ui-empty">
    <div class="ui-empty-icon">
      <RwIcon :name="icon" :size="26" />
    </div>
    <h3 class="ui-empty-title">{{ title }}</h3>
    <p v-if="description" class="ui-empty-description">{{ description }}</p>
    <div v-if="$slots.default" class="ui-empty-action">
      <slot />
    </div>
  </div>
</template>

<script setup lang="ts">
  import RwIcon from '@/components/RwIcon.vue'

  withDefaults(
    defineProps<{
      icon?: string
      title: string
      description?: string
    }>(),
    {
      icon: 'book',
      description: undefined,
    }
  )
</script>

<style scoped>
  .ui-empty {
    display: flex;
    align-items: center;
    flex-direction: column;
    justify-content: center;
    min-height: 220px;
    padding: 28px;
    text-align: center;
  }

  .ui-empty-icon {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 54px;
    height: 54px;
    margin-bottom: 14px;
    border-radius: var(--rw-radius-lg);
    background: var(--rw-green-light);
    color: var(--rw-green);
  }

  .ui-empty-title {
    margin: 0;
    color: var(--rw-ink);
    font-family: var(--font-read-serif);
    font-size: 18px;
    font-weight: 600;
  }

  .ui-empty-description {
    margin: 7px 0 0;
    color: var(--rw-muted);
    font-family: var(--font-read-sans);
    font-size: 13px;
    line-height: 1.6;
  }

  .ui-empty-action {
    margin-top: 18px;
  }
</style>
