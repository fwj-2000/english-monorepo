<template>
  <div>
    <CourseSkeleton v-if="loading" />
    <CourseEmpty v-else-if="items.length === 0" :mode="mode" @reset="emit('reset')" />
    <div v-else class="course-grid">
      <CourseCard
        v-for="course in items"
        :key="course.id"
        :course="course"
        :image-url="imageUrl(course.url)"
        :mode="mode"
        @action="emit('action', $event)"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
  import type { Course, CourseList } from '@en/common/course'
  import { uploadUrl } from '@/apis'
  import CourseCard from './CourseCard.vue'
  import CourseEmpty from './CourseEmpty.vue'
  import CourseSkeleton from './CourseSkeleton.vue'

  const props = withDefaults(
    defineProps<{
      items: CourseList
      loading?: boolean
      mode?: 'list' | 'my'
    }>(),
    {
      loading: false,
      mode: 'list',
    }
  )

  const emit = defineEmits<{
    action: [course: Course]
    reset: []
  }>()

  const imageUrl = (url: string) => uploadUrl + url
</script>

<style scoped>
  .course-grid {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 20px;
  }

  @media (max-width: 1000px) {
    .course-grid {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
  }

  @media (max-width: 640px) {
    .course-grid {
      grid-template-columns: minmax(0, 1fr);
    }
  }
</style>
