<template>
  <UiPageHeader
    eyebrow="Vocabulary Courses"
    title="精选课程"
    description="一次购买，长期有效 · 覆盖高考、考研、四六级、托福雅思等"
  >
    <template #actions>
      <slot name="actions" />
    </template>
  </UiPageHeader>
</template>

<script setup lang="ts">
  import UiPageHeader from '@/components/ui/UiPageHeader.vue'
</script>
