<template>
  <section class="rw-workflow">
    <div class="rw-container">
      <div class="rw-section-head">
        <p class="rw-eyebrow">每日工作流</p>
        <h2 class="rw-section-title">把学习拆小，才容易坚持</h2>
      </div>

      <div class="rw-workflow-grid">
        <article v-for="(step, index) in steps" :key="step.title" class="rw-workflow-step">
          <p class="rw-step-num">0{{ index + 1 }}</p>
          <div class="rw-step-icon">
            <RwIcon :name="step.icon" :size="24" />
          </div>
          <div>
            <h3 class="rw-workflow-title">{{ step.title }}</h3>
            <p class="rw-workflow-desc">{{ step.desc }}</p>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
  import RwIcon from '@/components/RwIcon.vue'

  const steps = [
    {
      title: '读一段',
      desc: 'AI 按你的水平生成分级短文，几分钟读完。文章来自真实语境，不是教材里的假对话。',
      icon: 'reading',
    },
    {
      title: '抽三个词',
      desc: '从你正在读的文章里收生词，附带真实语境例句。词不是随机的——是你刚刚遇见的。',
      icon: 'timer',
    },
    {
      title: '说一次',
      desc: '跟读打分 + 拼写检测，说完这一天的学习就完成了。AI 标出你的发音偏差，不靠感觉。',
      icon: 'microphone',
    },
  ] as const
</script>
