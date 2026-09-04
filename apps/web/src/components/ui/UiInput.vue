<template>
  <div class="ui-field">
    <label v-if="label" :for="inputId" class="ui-field-label">
      {{ label }}
      <span v-if="required" aria-hidden="true">*</span>
    </label>
    <div
      class="ui-input-shell"
      :class="{
        'ui-input-error': !!error,
        'ui-input-disabled': disabled,
      }"
    >
      <RwIcon v-if="prefixIcon" class="ui-input-prefix" :name="prefixIcon" :size="17" />
      <input
        :id="inputId"
        :value="model"
        :type="inputType"
        :placeholder="placeholder"
        :required="required"
        :disabled="disabled"
        :maxlength="maxlength"
        :autocomplete="autocomplete"
        :aria-invalid="!!error"
        :aria-describedby="error ? `${inputId}-error` : undefined"
        @input="onInput"
      />
      <button
        v-if="clearable && model"
        class="ui-input-action"
        type="button"
        aria-label="清空输入"
        @click="clear"
      >
        <RwIcon name="close" :size="14" />
      </button>
      <button
        v-if="showPasswordToggle && type === 'password'"
        class="ui-input-action"
        type="button"
        :aria-label="isVisible ? '隐藏密码' : '显示密码'"
        @click="isVisible = !isVisible"
      >
        <RwIcon :name="isVisible ? 'eye-off' : 'eye'" :size="16" />
      </button>
    </div>
    <p v-if="error" :id="`${inputId}-error`" class="ui-field-error" role="alert">{{ error }}</p>
  </div>
</template>

<script setup lang="ts">
  import { computed, shallowRef, useId } from 'vue'
  import RwIcon from '@/components/RwIcon.vue'

  const model = defineModel<string>({ required: true })
  const props = withDefaults(
    defineProps<{
      id?: string
      label?: string
      type?: string
      placeholder?: string
      error?: string
      required?: boolean
      disabled?: boolean
      autocomplete?: string
      maxlength?: number
      prefixIcon?: string
      clearable?: boolean
      showPasswordToggle?: boolean
    }>(),
    {
      id: undefined,
      label: undefined,
      type: 'text',
      placeholder: undefined,
      error: undefined,
      required: false,
      disabled: false,
      autocomplete: undefined,
      maxlength: undefined,
      prefixIcon: undefined,
      clearable: false,
      showPasswordToggle: false,
    }
  )

  const generatedId = useId()
  const isVisible = shallowRef(false)

  const inputId = computed(() => props.id ?? `ui-input-${generatedId}`)
  const inputType = computed(() =>
    props.type === 'password' && isVisible.value ? 'text' : props.type
  )

  const onInput = (event: Event) => {
    model.value = (event.target as HTMLInputElement).value
  }

  const clear = () => {
    model.value = ''
  }
</script>

<style scoped>
  .ui-field {
    display: flex;
    flex-direction: column;
    gap: 7px;
    min-width: 0;
  }

  .ui-field-label {
    color: var(--rw-ink);
    font-family: var(--font-read-sans);
    font-size: 13px;
    font-weight: 500;
    line-height: 1.4;
  }

  .ui-field-label span {
    margin-left: 3px;
    color: var(--rw-danger);
  }

  .ui-input-shell {
    display: flex;
    align-items: center;
    gap: 9px;
    min-height: 42px;
    padding: 0 12px;
    border: 1px solid var(--rw-border);
    border-radius: var(--rw-radius-md);
    background: var(--rw-card);
    color: var(--rw-ink);
    transition:
      border-color 0.15s ease,
      box-shadow 0.15s ease;
  }

  .ui-input-shell:focus-within {
    border-color: var(--rw-green);
    box-shadow: 0 0 0 3px color-mix(in srgb, var(--rw-green) 16%, transparent);
  }

  .ui-input-shell.ui-input-error {
    border-color: var(--rw-danger);
  }

  .ui-input-shell.ui-input-disabled {
    opacity: 0.6;
  }

  .ui-input-prefix {
    flex-shrink: 0;
    color: var(--rw-muted);
  }

  input {
    min-width: 0;
    flex: 1;
    border: 0;
    background: transparent;
    color: var(--rw-ink);
    font-family: var(--font-read-sans);
    font-size: 14px;
    line-height: 1.4;
    outline: 0;
  }

  input::placeholder {
    color: color-mix(in srgb, var(--rw-muted) 65%, transparent);
  }

  .ui-input-action {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 28px;
    height: 28px;
    flex-shrink: 0;
    border: 0;
    border-radius: 5px;
    background: transparent;
    color: var(--rw-muted);
    cursor: pointer;
  }

  .ui-input-action:hover {
    background: var(--rw-green-light);
    color: var(--rw-green);
  }

  .ui-field-error {
    margin: 0;
    color: var(--rw-danger);
    font-family: var(--font-read-sans);
    font-size: 12px;
    line-height: 1.4;
  }
</style>
