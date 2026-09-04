<template>
  <Teleport to="body">
    <Transition name="ui-modal">
      <div v-if="model" class="ui-modal-backdrop" @mousedown.self="closeFromBackdrop">
        <div
          ref="panelRef"
          class="ui-modal-panel"
          role="dialog"
          aria-modal="true"
          :aria-labelledby="titleId"
          tabindex="-1"
          @keydown="onKeydown"
        >
          <header class="ui-modal-header">
            <div>
              <h2 :id="titleId" class="ui-modal-title">{{ title }}</h2>
              <p v-if="description" class="ui-modal-description">{{ description }}</p>
            </div>
            <button class="ui-modal-close" type="button" aria-label="关闭弹窗" @click="close">
              <RwIcon name="close" :size="18" />
            </button>
          </header>
          <div class="ui-modal-body">
            <slot />
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup lang="ts">
  import { nextTick, useId, useTemplateRef, watch } from 'vue'
  import RwIcon from '@/components/RwIcon.vue'

  const model = defineModel<boolean>({ required: true })
  const props = withDefaults(
    defineProps<{
      title: string
      description?: string
      closeOnBackdrop?: boolean
    }>(),
    {
      description: undefined,
      closeOnBackdrop: true,
    }
  )

  const titleId = useId()
  const panelRef = useTemplateRef<HTMLElement>('panelRef')

  const close = () => {
    model.value = false
  }

  const closeFromBackdrop = () => {
    if (props.closeOnBackdrop) close()
  }

  watch(
    model,
    visible => {
      if (visible) {
        nextTick(() => panelRef.value?.focus())
      }
    },
    { flush: 'post' }
  )

  const onKeydown = (event: KeyboardEvent) => {
    if (event.key === 'Escape') {
      event.preventDefault()
      close()
      return
    }

    if (event.key !== 'Tab' || !panelRef.value) return

    const focusable = Array.from(
      panelRef.value.querySelectorAll<HTMLElement>(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
      )
    ).filter(element => !element.hasAttribute('disabled'))

    if (focusable.length === 0) return

    const first = focusable[0]
    const last = focusable[focusable.length - 1]
    const active = document.activeElement

    if (event.shiftKey && active === first) {
      event.preventDefault()
      last?.focus()
    } else if (!event.shiftKey && active === last) {
      event.preventDefault()
      first?.focus()
    }
  }
</script>

<style scoped>
  .ui-modal-backdrop {
    position: fixed;
    inset: 0;
    z-index: 80;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 20px;
    background: rgba(10, 16, 22, 0.58);
    backdrop-filter: blur(4px);
  }

  .ui-modal-panel {
    width: min(100%, 460px);
    max-height: calc(100vh - 40px);
    overflow-y: auto;
    border: 1px solid var(--rw-border);
    border-radius: var(--rw-radius-xl);
    background: var(--rw-card);
    color: var(--rw-ink);
    box-shadow: var(--rw-shadow-lg);
    outline: 0;
  }

  .ui-modal-header {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 16px;
    padding: 22px 24px 18px;
    border-bottom: 1px solid var(--rw-border);
  }

  .ui-modal-title {
    margin: 0;
    color: var(--rw-ink);
    font-family: var(--font-read-serif);
    font-size: 22px;
    font-weight: 700;
    line-height: 1.25;
  }

  .ui-modal-description {
    margin: 6px 0 0;
    color: var(--rw-muted);
    font-family: var(--font-read-sans);
    font-size: 13px;
    line-height: 1.5;
  }

  .ui-modal-close {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 32px;
    height: 32px;
    flex-shrink: 0;
    border: 0;
    border-radius: var(--rw-radius-md);
    background: transparent;
    color: var(--rw-muted);
    cursor: pointer;
  }

  .ui-modal-close:hover {
    background: var(--rw-green-light);
    color: var(--rw-green);
  }

  .ui-modal-body {
    padding: 24px;
  }

  .ui-modal-enter-active,
  .ui-modal-leave-active {
    transition: opacity 0.2s ease;
  }

  .ui-modal-enter-active .ui-modal-panel,
  .ui-modal-leave-active .ui-modal-panel {
    transition:
      transform 0.2s ease,
      opacity 0.2s ease;
  }

  .ui-modal-enter-from,
  .ui-modal-leave-to {
    opacity: 0;
  }

  .ui-modal-enter-from .ui-modal-panel,
  .ui-modal-leave-to .ui-modal-panel {
    opacity: 0;
    transform: translateY(12px) scale(0.98);
  }

  @media (max-width: 640px) {
    .ui-modal-backdrop {
      align-items: flex-end;
      padding: 0;
    }

    .ui-modal-panel {
      width: 100%;
      max-height: 92vh;
      border-radius: var(--rw-radius-xl) var(--rw-radius-xl) 0 0;
    }
  }
</style>
