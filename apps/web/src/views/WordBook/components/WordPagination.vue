<template>
  <UiPagination
    v-model:current-page="currentPage"
    v-model:page-size="pageSize"
    :total="total"
    :disabled="disabled"
    @change="emit('change')"
  />
</template>

<script setup lang="ts">
  import UiPagination from '@/components/ui/UiPagination.vue'

  const currentPage = defineModel<number>('currentPage', { default: 1 })
  const pageSize = defineModel<number>('pageSize', { default: 12 })

  const props = withDefaults(
    defineProps<{
      total: number
      disabled?: boolean
    }>(),
    {
      disabled: false,
    }
  )

  const emit = defineEmits<{
    change: []
  }>()
</script>
