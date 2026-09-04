<template>
  <nav class="ui-pagination" aria-label="分页">
    <button
      class="ui-page-button"
      type="button"
      :disabled="currentPage <= 1 || disabled"
      aria-label="上一页"
      @click="go(currentPage - 1)"
    >
      <RwIcon name="chevron-left" :size="16" />
    </button>
    <button
      v-for="page in visiblePages"
      :key="page"
      class="ui-page-button"
      :class="{ 'ui-page-active': page === currentPage }"
      type="button"
      :aria-current="page === currentPage ? 'page' : undefined"
      :disabled="disabled"
      @click="go(page)"
    >
      {{ page }}
    </button>
    <button
      class="ui-page-button"
      type="button"
      :disabled="currentPage >= totalPages || disabled"
      aria-label="下一页"
      @click="go(currentPage + 1)"
    >
      <RwIcon name="chevron-right" :size="16" />
    </button>
    <div class="ui-page-size">
      <label :for="pageSizeId">每页</label>
      <UiDropdown
        :id="pageSizeId"
        :model-value="pageSize"
        :options="pageSizeOptions"
        :disabled="disabled"
        class="ui-page-size-dropdown"
        @update:model-value="changePageSize"
      />
    </div>
  </nav>
</template>

<script setup lang="ts">
  import { computed, useId } from 'vue'
  import RwIcon from '@/components/RwIcon.vue'
  import UiDropdown from './UiDropdown.vue'

  const props = withDefaults(
    defineProps<{
      total: number
      disabled?: boolean
    }>(),
    {
      disabled: false,
    }
  )

  const currentPage = defineModel<number>('currentPage', { default: 1 })
  const pageSize = defineModel<number>('pageSize', { default: 12 })
  const emit = defineEmits<{
    change: []
  }>()

  const pageSizeOptions: Array<{ value: number; label: string }> = [
    { value: 12, label: '12' },
    { value: 24, label: '24' },
    { value: 48, label: '48' },
  ]
  const pageSizeId = useId()
  const totalPages = computed(() => Math.max(1, Math.ceil(props.total / pageSize.value)))
  const visiblePages = computed(() => {
    const start = Math.max(1, currentPage.value - 2)
    const end = Math.min(totalPages.value, start + 4)
    return Array.from({ length: end - start + 1 }, (_, index) => start + index)
  })

  const go = (page: number) => {
    if (page < 1 || page > totalPages.value || props.disabled) return
    currentPage.value = page
    emit('change')
  }

  const changePageSize = (value: number | string) => {
    pageSize.value = Number(value)
    currentPage.value = 1
    emit('change')
  }
</script>

<style scoped>
  .ui-pagination {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 5px;
    flex-wrap: wrap;
    margin-top: 28px;
  }

  .ui-page-button {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 34px;
    height: 34px;
    border: 1px solid var(--rw-border);
    border-radius: var(--rw-radius-md);
    background: var(--rw-card);
    color: var(--rw-ink);
    font-family: var(--font-read-sans);
    font-size: 13px;
    cursor: pointer;
    transition:
      background-color 0.15s ease,
      border-color 0.15s ease;
  }

  .ui-page-button:hover:not(:disabled),
  .ui-page-active {
    border-color: var(--rw-green);
    background: var(--rw-green-light);
    color: var(--rw-green);
  }

  .ui-page-button:disabled {
    cursor: not-allowed;
    opacity: 0.45;
  }

  .ui-page-size {
    display: inline-flex;
    align-items: center;
    gap: 7px;
    margin-left: 8px;
    color: var(--rw-muted);
    font-family: var(--font-read-sans);
    font-size: 12px;
  }

  .ui-page-size :deep(.ui-dropdown-trigger) {
    min-height: 32px;
    padding: 0 28px 0 10px;
    font-size: 12px;
  }

  .ui-page-size :deep(.ui-dropdown-panel) {
    min-width: 100%;
  }

  .ui-page-size :deep(.ui-dropdown-option) {
    padding: 7px 10px;
    font-size: 12px;
  }
</style>
