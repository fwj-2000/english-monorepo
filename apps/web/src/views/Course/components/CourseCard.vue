<template>
  <UiCard padding="none" hover class="course-card">
    <article class="course-card-inner">
      <div class="course-card-image">
        <img :src="imageUrl" :alt="course.name" loading="lazy" />
        <span class="course-card-label">词汇</span>
      </div>
      <div class="course-card-body">
        <UiBadge tone="green">{{ course.value }}</UiBadge>
        <h2 class="course-card-title">{{ course.name }}</h2>
        <p class="course-card-description">{{ course.description }}</p>
        <div class="course-card-meta">
          <span>讲师 {{ course.teacher }}</span>
          <strong>¥{{ course.price }}</strong>
        </div>
        <UiButton
          :variant="mode === 'my' ? 'outline' : 'primary'"
          full-width
          class="course-card-action"
          @click="emit('action', course)"
        >
          {{ mode === 'my' ? '学习课程' : '购买课程' }}
        </UiButton>
      </div>
    </article>
  </UiCard>
</template>

<script setup lang="ts">
  import type { Course } from '@en/common/course'
  import UiBadge from '@/components/ui/UiBadge.vue'
  import UiButton from '@/components/ui/UiButton.vue'
  import UiCard from '@/components/ui/UiCard.vue'

  const props = withDefaults(
    defineProps<{
      course: Course
      imageUrl: string
      mode?: 'list' | 'my'
    }>(),
    {
      mode: 'list',
    }
  )

  const emit = defineEmits<{
    action: [course: Course]
  }>()
</script>

<style scoped>
  .course-card {
    height: 100%;
  }

  .course-card-inner {
    display: flex;
    flex-direction: column;
    height: 100%;
  }

  .course-card-image {
    position: relative;
    min-height: 170px;
    aspect-ratio: 4 / 3;
    overflow: hidden;
    background: var(--rw-green-light);
  }

  .course-card-image img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.35s ease;
  }

  .course-card:hover .course-card-image img {
    transform: scale(1.04);
  }

  .course-card-label {
    position: absolute;
    top: 12px;
    left: 12px;
    padding: 5px 9px;
    border-radius: 5px;
    background: var(--rw-image-tag-bg);
    color: var(--rw-image-tag-fg);
    font-family: var(--font-read-sans);
    font-size: 11px;
    font-weight: 600;
  }

  .course-card-body {
    display: flex;
    flex: 1;
    flex-direction: column;
    padding: 18px;
  }

  .course-card-title {
    margin: 12px 0 0;
    color: var(--rw-ink);
    font-family: var(--font-read-serif);
    font-size: 18px;
    font-weight: 600;
  }

  .course-card-description {
    margin: 8px 0 18px;
    color: var(--rw-muted);
    font-family: var(--font-read-sans);
    font-size: 13px;
    line-height: 1.6;
  }

  .course-card-meta {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    margin-top: auto;
    padding-top: 14px;
    border-top: 1px solid var(--rw-border);
    color: var(--rw-muted);
    font-family: var(--font-read-sans);
    font-size: 12px;
  }

  .course-card-meta strong {
    color: var(--rw-green);
    font-size: 18px;
  }

  .course-card-action {
    margin-top: 16px;
  }
</style>
