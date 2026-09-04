<template>
  <div class="ui-select-field">
    <label v-if="label" :for="selectId" class="ui-select-label">{{ label }}</label>
    <UiDropdown
      v-model="model"
      :id="selectId"
      :options="options"
      :disabled="disabled"
      :aria-invalid="!!error"
    />
    <p v-if="error" :id="`${selectId}-error`" class="ui-select-error" role="alert">
      {{ error }}
    </p>
  </div>
</template>

<script setup lang="ts">
  import { computed, useId } from 'vue'
  import UiDropdown from './UiDropdown.vue'

  const model = defineModel<string>({ required: true })
  const props = withDefaults(
    defineProps<{
      id?: string
      label?: string
      options: Array<{ value: string; label: string }>
      disabled?: boolean
      error?: string
    }>(),
    {
      id: undefined,
      label: undefined,
      disabled: false,
      error: undefined,
    }
  )

  const generatedId = useId()
  const selectId = computed(() => props.id ?? `ui-select-${generatedId}`)
</script>

<style scoped>
  .ui-select-field {
    display: flex;
    flex-direction: column;
    gap: 7px;
    min-width: 150px;
  }

  .ui-select-label {
    color: var(--rw-ink);
    font-family: var(--font-read-sans);
    font-size: 13px;
    font-weight: 500;
  }

  .ui-select-error {
    color: var(--rw-danger);
    font-family: var(--font-read-sans);
    font-size: 12px;
  }
</style>
