<template>
  <section class="rw-capabilities">
    <div class="rw-container rw-cap-grid">
      <div>
        <p class="rw-eyebrow">核心能力</p>
        <h2 class="rw-cap-title">
          少一点提示，<br />
          多一点练习
        </h2>
      </div>

      <div class="rw-cap-items">
        <article v-for="item in capabilities" :key="item.title" class="rw-cap-item">
          <div class="rw-cap-icon">
            <RwIcon :name="item.icon" :size="20" />
          </div>
          <h3 class="rw-cap-item-title">{{ item.title }}</h3>
          <p class="rw-cap-desc">{{ item.desc }}</p>
        </article>
        <div class="rw-cap-item rw-cap-item-empty" aria-hidden="true"></div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
  import RwIcon from '@/components/RwIcon.vue'

  const capabilities: Array<{
    title: string
    desc: string
    icon: 'reading' | 'microphone' | 'edit' | 'check-circle' | 'timer'
  }> = [
    {
      title: '真实阅读',
      desc: '文章来自真实语境，不是单词书上的孤立词条',
      icon: 'reading',
    },
    {
      title: '发音模仿',
      desc: '跟读逐句打分，标出发音偏差，不靠主观感受',
      icon: 'microphone',
    },
    {
      title: '拼写检测',
      desc: '听音拼写，代替机械抄写——主动回忆比被动看更有效',
      icon: 'edit',
    },
    {
      title: '掌握度追踪',
      desc: '每个词有明确状态：待确认 / 复习中 / 已掌握，不靠模糊的感觉',
      icon: 'check-circle',
    },
    {
      title: '节奏可控',
      desc: '每天一段、三个词，量小到不好意思放弃——长期才是真的赢',
      icon: 'timer',
    },
  ]
</script>
