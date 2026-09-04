<template>
  <button
    :type="type"
    :class="[
      'ui-button',
      `ui-button-${variant}`,
      `ui-button-${size}`,
      { 'ui-button-full': fullWidth },
    ]"
    :disabled="disabled || loading"
    :aria-busy="loading ? 'true' : undefined"
    @click="handleClick"
  >
    <RwIcon v-if="loading" name="loading" :size="iconSize" class="ui-button-spinner" />
    <slot />
  </button>
</template>

<script setup lang="ts">
  import { computed } from 'vue'
  import RwIcon from '@/components/RwIcon.vue'

  type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger'
  type ButtonSize = 'sm' | 'md' | 'lg' | 'icon'

  const props = withDefaults(
    defineProps<{
      variant?: ButtonVariant
      size?: ButtonSize
      type?: 'button' | 'submit' | 'reset'
      disabled?: boolean
      loading?: boolean
      fullWidth?: boolean
    }>(),
    {
      variant: 'primary',
      size: 'md',
      type: 'button',
      disabled: false,
      loading: false,
      fullWidth: false,
    }
  )

  const emit = defineEmits<{
    click: [event: MouseEvent]
  }>()

  const iconSize = computed(() => (props.size === 'sm' || props.size === 'icon' ? 14 : 16))

  const handleClick = (event: MouseEvent) => {
    if (props.disabled || props.loading) return
    emit('click', event)
  }
</script>

<style scoped>
  .ui-button {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 7px;
    border: 1px solid transparent;
    border-radius: var(--rw-radius-md);
    font-family: var(--font-read-sans);
    font-weight: 500;
    line-height: 1;
    white-space: nowrap;
    cursor: pointer;
    transition:
      background-color 0.15s ease,
      border-color 0.15s ease,
      color 0.15s ease,
      transform 0.15s ease;
  }

  .ui-button:focus-visible {
    outline: 2px solid var(--rw-green);
    outline-offset: 2px;
  }

  .ui-button:disabled {
    cursor: not-allowed;
    opacity: 0.55;
  }

  .ui-button-primary {
    background: var(--rw-green);
    color: var(--rw-on-accent);
  }

  .ui-button-primary:hover {
    background: var(--rw-green-dark);
  }

  .ui-button-secondary {
    background: var(--rw-green-light);
    color: var(--rw-green);
  }

  .ui-button-secondary:hover {
    background: var(--rw-green-light);
    filter: brightness(0.97);
  }

  .ui-button-outline {
    border-color: var(--rw-border);
    background: var(--rw-card);
    color: var(--rw-ink);
  }

  .ui-button-outline:hover {
    border-color: var(--rw-green);
    background: var(--rw-green-light);
  }

  .ui-button-ghost {
    background: transparent;
    color: var(--rw-muted);
  }

  .ui-button-ghost:hover {
    background: var(--rw-green-light);
    color: var(--rw-green);
  }

  .ui-button-danger {
    background: var(--rw-danger);
    color: var(--rw-on-accent);
  }

  .ui-button-danger:hover {
    filter: brightness(0.95);
  }

  .ui-button-icon {
    width: 36px;
    height: 36px;
    padding: 0;
  }

  .ui-button-sm {
    min-height: 32px;
    padding: 0 12px;
    font-size: 13px;
  }

  .ui-button-md {
    min-height: 40px;
    padding: 0 16px;
    font-size: 14px;
  }

  .ui-button-lg {
    min-height: 46px;
    padding: 0 22px;
    font-size: 15px;
  }

  .ui-button-full {
    width: 100%;
  }

  .ui-button-spinner {
    animation: ui-spin 0.8s linear infinite;
  }

  @keyframes ui-spin {
    to {
      transform: rotate(360deg);
    }
  }
</style>
