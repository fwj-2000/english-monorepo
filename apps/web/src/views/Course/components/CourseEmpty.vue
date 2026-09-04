<template>
  <UiEmpty :icon="config.icon" :title="config.title" :description="config.description">
    <UiButton v-if="config.actionLabel" variant="outline" @click="emit('reset')">
      {{ config.actionLabel }}
    </UiButton>
  </UiEmpty>
</template>

<script setup lang="ts">
  import { computed } from 'vue'
  import UiButton from '@/components/ui/UiButton.vue'
  import UiEmpty from '@/components/ui/UiEmpty.vue'

  const props = withDefaults(
    defineProps<{
      mode?: 'list' | 'my'
    }>(),
    {
      mode: 'list',
    }
  )

  const emit = defineEmits<{
    reset: []
  }>()

  const config = computed(() => {
    if (props.mode === 'my') {
      return {
        icon: 'book' as const,
        title: '还没有购买的课程',
        description: '精选课程里挑选一门感兴趣的开始吧',
        actionLabel: '去精选课程看看',
      }
    }
    return {
      icon: 'book' as const,
      title: '暂无课程',
      description: '暂时没有可显示的课程，请稍后再试',
      actionLabel: '刷新',
    }
  })
</script>
