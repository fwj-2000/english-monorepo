<template>
  <section class="rw-cta">
    <div class="rw-container rw-cta-grid">
      <div>
        <p class="rw-eyebrow">开始学习</p>
        <h2 class="rw-cta-title">
          今天读一段<br />
          就够了
        </h2>
        <p class="rw-cta-desc">
          注册后 1 分钟内开始你的第一篇阅读。<br />
          不需要信用卡，不需要设置，直接读。
        </p>
        <button class="rw-btn-primary" type="button" @click="emit('start')">免费开始学习</button>
      </div>

      <div class="rw-cta-list">
        <div v-for="item in benefits" :key="item" class="rw-cta-item">
          <span class="rw-cta-check">
            <RwIcon name="check" :size="12" />
          </span>
          <span class="rw-cta-item-text">{{ item }}</span>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
  import RwIcon from '@/components/RwIcon.vue'

  const emit = defineEmits<{
    start: []
  }>()

  const benefits = [
    'AI 按你水平选择文章，不会太难也不会太水',
    '每天 5 分钟，遗忘曲线自动安排复习',
    '发音反馈 + 拼写检测，一次学扎实',
    '高考 · 四六级 · 考研 · 托福雅思，词库全覆盖',
  ]
</script>
