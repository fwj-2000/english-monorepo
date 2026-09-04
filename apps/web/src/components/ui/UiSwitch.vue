<template>
  <button
    class="ui-switch"
    :class="{ 'ui-switch-checked': model }"
    type="button"
    role="switch"
    :aria-checked="model"
    :disabled="disabled"
    @click="model = !model"
  >
    <span class="ui-switch-thumb"></span>
  </button>
</template>

<script setup lang="ts">
  const model = defineModel<boolean>({ default: false })

  defineProps<{
    disabled?: boolean
  }>()
</script>

<style scoped>
  .ui-switch {
    position: relative;
    display: inline-flex;
    align-items: center;
    width: 42px;
    height: 24px;
    padding: 3px;
    border: 0;
    border-radius: 999px;
    background: var(--rw-border);
    cursor: pointer;
    transition: background-color 0.15s ease;
  }

  .ui-switch:focus-visible {
    outline: 2px solid var(--rw-green);
    outline-offset: 2px;
  }

  .ui-switch:disabled {
    cursor: not-allowed;
    opacity: 0.55;
  }

  .ui-switch-checked {
    background: var(--rw-green);
  }

  .ui-switch-thumb {
    width: 18px;
    height: 18px;
    border-radius: 50%;
    background: #fff;
    box-shadow: 0 1px 3px rgba(29, 43, 56, 0.18);
    transition: transform 0.15s ease;
  }

  .ui-switch-checked .ui-switch-thumb {
    transform: translateX(18px);
  }
</style>
