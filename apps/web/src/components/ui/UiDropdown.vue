<template>
  <div
    ref="rootRef"
    class="ui-dropdown"
    :class="{ 'ui-dropdown-open': open, 'ui-dropdown-up': dropUp, 'ui-dropdown-disabled': disabled }"
    @keydown.esc.stop="close"
  >
    <button
      :id="buttonId"
      ref="triggerRef"
      type="button"
      class="ui-dropdown-trigger"
      :disabled="disabled"
      aria-haspopup="listbox"
      :aria-expanded="open"
      :aria-invalid="ariaInvalid === true ? true : ariaInvalid === false ? false : undefined"
      @click="toggle"
    >
      <span class="ui-dropdown-value">{{ currentLabel }}</span>
      <RwIcon name="chevron-down" :size="14" class="ui-dropdown-chevron" />
    </button>
    <Transition name="ui-dropdown-panel">
      <ul v-if="open" class="ui-dropdown-panel" role="listbox">
        <li
          v-for="option in options"
          :key="String(option.value)"
          role="option"
          :aria-selected="option.value === modelValue"
          class="ui-dropdown-option"
          :class="{ 'ui-dropdown-option-active': option.value === modelValue }"
          @click="select(option.value)"
        >
          {{ option.label }}
        </li>
      </ul>
    </Transition>
  </div>
</template>

<script setup lang="ts">
  import { computed, nextTick, onBeforeUnmount, ref, useId } from 'vue'
  import RwIcon from '@/components/RwIcon.vue'

  type DropdownValue = string | number

  const props = withDefaults(
    defineProps<{
      modelValue: DropdownValue
      options: Array<{ value: DropdownValue; label: string }>
      disabled?: boolean
      id?: string
      ariaInvalid?: boolean | string
    }>(),
    {
      disabled: false,
      id: undefined,
      ariaInvalid: false,
    }
  )

  const emit = defineEmits<{
    'update:modelValue': [value: DropdownValue]
  }>()

  const generatedId = useId()
  const buttonId = computed(() => props.id ?? `ui-dropdown-${generatedId}`)

  const rootRef = ref<HTMLElement | null>(null)
  const triggerRef = ref<HTMLButtonElement | null>(null)
  const open = ref(false)
  const dropUp = ref(false)

  const currentLabel = computed(() => {
    const found = props.options.find(option => option.value === props.modelValue)
    return found ? found.label : String(props.modelValue)
  })

  const chooseDirection = () => {
    if (!rootRef.value) return
    const rect = rootRef.value.getBoundingClientRect()
    const spaceBelow = window.innerHeight - rect.bottom
    const spaceAbove = rect.top
    dropUp.value = spaceBelow < 220 && spaceAbove > spaceBelow
  }

  const openDropdown = async () => {
    if (props.disabled) return
    chooseDirection()
    open.value = true
    await nextTick()
  }

  const close = () => {
    open.value = false
  }

  const toggle = () => {
    if (open.value) {
      close()
    } else {
      void openDropdown()
    }
  }

  const select = (value: DropdownValue) => {
    if (value !== props.modelValue) emit('update:modelValue', value)
    close()
    triggerRef.value?.focus()
  }

  const onDocClick = (event: MouseEvent) => {
    if (!open.value) return
    const target = event.target as Node | null
    if (target && rootRef.value && !rootRef.value.contains(target)) {
      close()
    }
  }

  if (typeof window !== 'undefined') {
    window.addEventListener('mousedown', onDocClick)
    onBeforeUnmount(() => {
      window.removeEventListener('mousedown', onDocClick)
    })
  }
</script>

<style scoped>
  .ui-dropdown {
    position: relative;
    display: inline-flex;
    min-width: 0;
  }

  .ui-dropdown-trigger {
    display: inline-flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    min-height: 40px;
    width: 100%;
    padding: 0 32px 0 12px;
    border: 1px solid var(--rw-border);
    border-radius: var(--rw-radius-md);
    background: var(--rw-card);
    color: var(--rw-ink);
    font-family: var(--font-read-sans);
    font-size: 14px;
    line-height: 1.4;
    cursor: pointer;
    outline: 0;
    transition:
      border-color 0.15s ease,
      box-shadow 0.15s ease,
      background-color 0.15s ease;
  }

  .ui-dropdown-trigger:hover:not(:disabled) {
    border-color: var(--rw-green);
  }

  .ui-dropdown-trigger:focus-visible {
    border-color: var(--rw-green);
    box-shadow: 0 0 0 3px color-mix(in srgb, var(--rw-green) 18%, transparent);
  }

  .ui-dropdown-trigger:disabled {
    cursor: not-allowed;
    opacity: 0.55;
  }

  .ui-dropdown-value {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .ui-dropdown-chevron {
    color: var(--rw-muted);
    transition: transform 0.18s ease;
  }

  .ui-dropdown-open .ui-dropdown-chevron {
    transform: rotate(180deg);
  }

  .ui-dropdown-panel {
    position: absolute;
    top: calc(100% + 4px);
    left: 0;
    right: 0;
    z-index: 30;
    margin: 0;
    padding: 4px;
    list-style: none;
    background: var(--rw-card);
    border: 1px solid var(--rw-border);
    border-radius: var(--rw-radius-md);
    box-shadow: var(--rw-shadow-md);
    max-height: 240px;
    overflow-y: auto;
  }

  .ui-dropdown-up .ui-dropdown-panel {
    top: auto;
    bottom: calc(100% + 4px);
  }

  .ui-dropdown-option {
    padding: 8px 10px;
    border-radius: 6px;
    color: var(--rw-ink);
    font-family: var(--font-read-sans);
    font-size: 14px;
    line-height: 1.4;
    cursor: pointer;
    transition: background-color 0.12s ease, color 0.12s ease;
  }

  .ui-dropdown-option:hover {
    background: var(--rw-green-light);
  }

  .ui-dropdown-option-active {
    color: var(--rw-green);
    background: var(--rw-green-light);
    font-weight: 500;
  }

  .ui-dropdown-panel-enter-active,
  .ui-dropdown-panel-leave-active {
    transition:
      opacity 0.2s ease,
      transform 0.2s ease;
  }

  .ui-dropdown-panel-enter-from,
  .ui-dropdown-panel-leave-to {
    opacity: 0;
    transform: translateY(-4px);
  }

  .ui-dropdown-up .ui-dropdown-panel-enter-from,
  .ui-dropdown-up .ui-dropdown-panel-leave-to {
    transform: translateY(4px);
  }
</style>
