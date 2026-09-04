<template>
  <UiEmpty icon="search" title="暂无匹配单词" description="换一个关键词或清除考试筛选试试">
    <UiButton variant="outline" @click="emit('reset')">清除筛选</UiButton>
  </UiEmpty>
</template>

<script setup lang="ts">
  import UiButton from '@/components/ui/UiButton.vue'
  import UiEmpty from '@/components/ui/UiEmpty.vue'

  const emit = defineEmits<{
    reset: []
  }>()
</script>
