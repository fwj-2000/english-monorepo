<template>
  <label class="ui-checkbox" :class="{ 'ui-checkbox-disabled': disabled }">
    <input v-model="model" :disabled="disabled" :aria-invalid="!!error" type="checkbox" />
    <span class="ui-checkbox-box">
      <RwIcon v-if="model" name="check" :size="12" />
    </span>
    <span v-if="label" class="ui-checkbox-label">{{ label }}</span>
    <span v-if="error" class="ui-checkbox-error">{{ error }}</span>
  </label>
</template>

<script setup lang="ts">
  import RwIcon from '@/components/RwIcon.vue'

  const model = defineModel<boolean>({ required: true })

  withDefaults(
    defineProps<{
      label?: string
      disabled?: boolean
      error?: string
    }>(),
    {
      label: undefined,
      disabled: false,
      error: undefined,
    }
  )
</script>

<style scoped>
  .ui-checkbox {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    min-height: 32px;
    color: var(--rw-ink);
    font-family: var(--font-read-sans);
    font-size: 13px;
    cursor: pointer;
  }

  .ui-checkbox input {
    position: absolute;
    width: 1px;
    height: 1px;
    opacity: 0;
    pointer-events: none;
  }

  .ui-checkbox-box {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 18px;
    height: 18px;
    flex-shrink: 0;
    border: 1px solid var(--rw-border);
    border-radius: 5px;
    background: var(--rw-card);
    color: #fff;
    transition:
      background-color 0.15s ease,
      border-color 0.15s ease;
  }

  .ui-checkbox input:checked + .ui-checkbox-box {
    border-color: var(--rw-green);
    background: var(--rw-green);
  }

  .ui-checkbox input:focus-visible + .ui-checkbox-box {
    outline: 2px solid var(--rw-green);
    outline-offset: 2px;
  }

  .ui-checkbox-disabled {
    cursor: not-allowed;
    opacity: 0.55;
  }

  .ui-checkbox-error {
    color: var(--rw-danger);
    font-size: 12px;
  }
</style>
