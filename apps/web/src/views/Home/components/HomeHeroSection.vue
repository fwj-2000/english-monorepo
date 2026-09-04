<template>
  <section class="rw-hero">
    <div class="rw-container rw-hero-grid">
      <div>
        <p class="rw-eyebrow">English · Reading · Memory</p>
        <h1 class="rw-hero-title">
          先读懂，<br />
          再记住。
        </h1>
        <p class="rw-hero-lede">
          每天读一小段真实英语，生词自动收进你的复习计划。少一点死记硬背，多一点真正的阅读。
        </p>
        <div class="rw-btn-row">
          <button class="rw-btn-primary" type="button" @click="emit('start')">免费开始学习</button>
          <button class="rw-btn-outline" type="button" @click="emit('learn')">看看怎么学</button>
        </div>

        <div class="rw-stats-row">
          <div v-for="stat in stats" :key="stat.label">
            <p class="rw-stat-number">{{ stat.number }}</p>
            <p class="rw-stat-label">{{ stat.label }}</p>
          </div>
        </div>
      </div>

      <div class="rw-hero-visual">
        <div class="rw-article-wrap">
          <article class="rw-article-card">
            <header class="rw-article-head">
              <div>
                <p class="rw-article-meta">CET-6 · Level B2</p>
                <p class="rw-article-title">The Value of Consistent Effort</p>
              </div>
              <span class="rw-article-badge">今日阅读</span>
            </header>

            <p class="rw-article-text">
              Learning a language requires
              <button
                class="rw-word-highlight rw-word-highlight-green"
                :class="{ 'rw-word-active': activeWord === 'considerable' }"
                type="button"
                @click="selectWord('considerable')"
              >
                considerable
              </button>
              patience. Those who
              <button
                class="rw-word-highlight rw-word-highlight-sienna"
                :class="{ 'rw-word-active': activeWord === 'persevere' }"
                type="button"
                @click="selectWord('persevere')"
              >
                persevere
              </button>
              through daily reading gradually
              <button
                class="rw-word-highlight rw-word-highlight-olive"
                :class="{ 'rw-word-active': activeWord === 'accumulate' }"
                type="button"
                @click="selectWord('accumulate')"
              >
                accumulate
              </button>
              a vocabulary that truly serves them in real communication.
            </p>

            <footer class="rw-word-count-bar">
              <span class="rw-word-count-text">已收词</span>
              <span class="rw-progress-track">
                <span class="rw-progress-fill" style="width: 40%"></span>
              </span>
              <span class="rw-word-count-text">3 / 8 词</span>
            </footer>
          </article>

          <div class="rw-floating-word-card" aria-live="polite">
            <div class="rw-fwc-head">
              <div>
                <p class="rw-fwc-word">{{ activeInfo.word }}</p>
                <p class="rw-fwc-pos">{{ activeInfo.pos }}</p>
              </div>
              <span class="rw-status-badge" :class="statusClass">{{ activeInfo.status }}</span>
            </div>
            <p class="rw-fwc-cn">{{ activeInfo.cn }}</p>
            <p class="rw-fwc-quote">
              "...requires <em>{{ activeInfo.word }}</em> patience..."
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
  import { computed, shallowRef } from 'vue'

  type WordKey = 'considerable' | 'persevere' | 'accumulate'
  type WordStatus = '复习中' | '待确认' | '已掌握'

  interface WordInfo {
    word: WordKey
    pos: string
    cn: string
    status: WordStatus
  }

  const emit = defineEmits<{
    start: []
    learn: []
  }>()

  const wordData: Record<WordKey, WordInfo> = {
    considerable: {
      word: 'considerable',
      pos: 'adj.',
      cn: '相当大的；值得考虑的',
      status: '复习中',
    },
    persevere: {
      word: 'persevere',
      pos: 'v.',
      cn: '坚持；不屈不挠',
      status: '待确认',
    },
    accumulate: {
      word: 'accumulate',
      pos: 'v.',
      cn: '积累；逐渐增多',
      status: '已掌握',
    },
  }

  const stats = [
    { number: '12,000+', label: '活跃学习者' },
    { number: '98 万', label: '累计收词次数' },
    { number: '4.8', label: '平均满意度' },
  ]

  const statusClassMap: Record<WordStatus, string> = {
    复习中: 'rw-status-review',
    待确认: 'rw-status-confirm',
    已掌握: 'rw-status-mastered',
  }

  const activeWord = shallowRef<WordKey>('considerable')
  const activeInfo = computed(() => wordData[activeWord.value])
  const statusClass = computed(() => statusClassMap[activeInfo.value.status])

  const selectWord = (word: WordKey) => {
    activeWord.value = word
  }
</script>
