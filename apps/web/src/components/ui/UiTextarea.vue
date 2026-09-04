<template>
  <div class="ui-textarea-field">
    <label v-if="label" :for="textareaId" class="ui-textarea-label">
      {{ label }}
      <span v-if="required" aria-hidden="true">*</span>
    </label>
    <textarea
      :id="textareaId"
      :value="model"
      :placeholder="placeholder"
      :rows="rows"
      :maxlength="maxlength"
      :disabled="disabled"
      :aria-invalid="!!error"
      :aria-describedby="error ? `${textareaId}-error` : undefined"
      @input="onInput"
    ></textarea>
    <div class="ui-textarea-footer">
      <span v-if="error" :id="`${textareaId}-error`" class="ui-textarea-error" role="alert">
        {{ error }}
      </span>
      <span v-if="maxlength" class="ui-textarea-count">{{ model.length }} / {{ maxlength }}</span>
    </div>
  </div>
</template>

<script setup lang="ts">
  import { computed, useId } from 'vue'

  const model = defineModel<string>({ required: true })
  const props = withDefaults(
    defineProps<{
      id?: string
      label?: string
      placeholder?: string
      rows?: number
      maxlength?: number
      disabled?: boolean
      required?: boolean
      error?: string
    }>(),
    {
      id: undefined,
      label: undefined,
      placeholder: undefined,
      rows: 4,
      maxlength: undefined,
      disabled: false,
      required: false,
      error: undefined,
    }
  )

  const generatedId = useId()
  const textareaId = computed(() => props.id ?? `ui-textarea-${generatedId}`)

  const onInput = (event: Event) => {
    model.value = (event.target as HTMLTextAreaElement).value
  }
</script>

<style scoped>
  .ui-textarea-field {
    display: flex;
    flex-direction: column;
    gap: 7px;
  }

  .ui-textarea-label {
    color: var(--rw-ink);
    font-family: var(--font-read-sans);
    font-size: 13px;
    font-weight: 500;
  }

  .ui-textarea-label span {
    color: var(--rw-danger);
    margin-left: 3px;
  }

  textarea {
    width: 100%;
    min-height: 96px;
    resize: vertical;
    border: 1px solid var(--rw-border);
    border-radius: var(--rw-radius-md);
    background: var(--rw-card);
    color: var(--rw-ink);
    font-family: var(--font-read-sans);
    font-size: 14px;
    line-height: 1.5;
    padding: 11px 12px;
    outline: 0;
  }

  textarea:focus {
    border-color: var(--rw-green);
    box-shadow: 0 0 0 3px color-mix(in srgb, var(--rw-green) 16%, transparent);
  }

  textarea::placeholder {
    color: color-mix(in srgb, var(--rw-muted) 65%, transparent);
  }

  .ui-textarea-footer {
    display: flex;
    justify-content: space-between;
    gap: 12px;
  }

  .ui-textarea-error {
    color: var(--rw-danger);
    font-family: var(--font-read-sans);
    font-size: 12px;
  }

  .ui-textarea-count {
    color: var(--rw-muted);
    font-family: var(--font-read-sans);
    font-size: 12px;
  }
</style>
