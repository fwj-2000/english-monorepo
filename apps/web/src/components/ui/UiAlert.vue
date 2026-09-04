<template>
  <div :class="['ui-alert', `ui-alert-${tone}`]" role="status">
    <RwIcon :name="icon" :size="18" class="ui-alert-icon" />
    <div>
      <strong v-if="title" class="ui-alert-title">{{ title }}</strong>
      <p v-if="description" class="ui-alert-description">{{ description }}</p>
    </div>
    <button
      v-if="closable"
      class="ui-alert-close"
      type="button"
      aria-label="关闭提示"
      @click="emit('close')"
    >
      <RwIcon name="close" :size="14" />
    </button>
  </div>
</template>

<script setup lang="ts">
  import { computed } from 'vue'
  import RwIcon from '@/components/RwIcon.vue'

  type AlertTone = 'success' | 'error' | 'warning' | 'info'

  const props = withDefaults(
    defineProps<{
      tone?: AlertTone
      title?: string
      description?: string
      closable?: boolean
    }>(),
    {
      tone: 'info',
      title: undefined,
      description: undefined,
      closable: false,
    }
  )

  const emit = defineEmits<{
    close: []
  }>()

  const icon = computed(() => {
    if (props.tone === 'success') return 'check-circle'
    if (props.tone === 'error') return 'warning'
    return 'info'
  })
</script>

<style scoped>
  .ui-alert {
    display: flex;
    align-items: flex-start;
    gap: 10px;
    padding: 12px 14px;
    border: 1px solid var(--rw-border);
    border-radius: var(--rw-radius-md);
    font-family: var(--font-read-sans);
  }

  .ui-alert-success {
    border-color: color-mix(in srgb, var(--rw-green) 35%, var(--rw-border));
    background: var(--rw-green-light);
    color: var(--rw-green);
  }

  .ui-alert-error {
    border-color: color-mix(in srgb, var(--rw-danger) 35%, var(--rw-border));
    background: var(--rw-danger-bg);
    color: var(--rw-danger);
  }

  .ui-alert-warning {
    border-color: color-mix(in srgb, var(--rw-warning) 35%, var(--rw-border));
    background: var(--rw-warning-bg);
    color: var(--rw-warning);
  }

  .ui-alert-info {
    border-color: color-mix(in srgb, var(--rw-info) 35%, var(--rw-border));
    background: var(--rw-info-bg);
    color: var(--rw-info);
  }

  .ui-alert-icon {
    flex-shrink: 0;
    margin-top: 1px;
  }

  .ui-alert-title {
    display: block;
    font-size: 13px;
    font-weight: 600;
  }

  .ui-alert-description {
    margin: 2px 0 0;
    font-size: 13px;
    line-height: 1.5;
  }

  .ui-alert-close {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 24px;
    height: 24px;
    flex-shrink: 0;
    border: 0;
    border-radius: 5px;
    background: transparent;
    color: currentColor;
    cursor: pointer;
  }

  .ui-alert-close:hover {
    opacity: 0.7;
  }
</style>
