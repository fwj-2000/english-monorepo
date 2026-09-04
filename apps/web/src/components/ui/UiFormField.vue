<template>
  <div class="ui-form-field">
    <label v-if="label" :for="fieldId" class="ui-form-label">
      {{ label }}
      <span v-if="required" aria-hidden="true">*</span>
    </label>
    <slot :id="fieldId" />
    <p v-if="error" class="ui-form-error" role="alert">{{ error }}</p>
  </div>
</template>

<script setup lang="ts">
  import { computed, useId } from 'vue'

  const props = withDefaults(
    defineProps<{
      id?: string
      label?: string
      required?: boolean
      error?: string
    }>(),
    {
      id: undefined,
      label: undefined,
      required: false,
      error: undefined,
    }
  )

  const generatedId = useId()
  const fieldId = computed(() => props.id ?? `ui-field-${generatedId}`)
</script>

<style scoped>
  .ui-form-field {
    display: flex;
    flex-direction: column;
    gap: 7px;
  }

  .ui-form-label {
    color: var(--rw-ink);
    font-family: var(--font-read-sans);
    font-size: 13px;
    font-weight: 500;
  }

  .ui-form-label span {
    margin-left: 3px;
    color: var(--rw-danger);
  }

  .ui-form-error {
    margin: 0;
    color: var(--rw-danger);
    font-family: var(--font-read-sans);
    font-size: 12px;
  }
</style>
