<template>
  <section class="rw-vocab">
    <div class="rw-container">
      <div class="rw-section-head">
        <p class="rw-eyebrow">词库覆盖</p>
        <h2 class="rw-section-title">从考试词库开始</h2>
      </div>

      <div class="rw-tab-switcher" role="tablist" aria-label="考试词库">
        <button
          v-for="tab in vocabTabs"
          :key="tab.id"
          class="rw-tab-button"
          :class="{ 'rw-tab-active': activeTab === tab.id }"
          type="button"
          role="tab"
          :aria-selected="activeTab === tab.id"
          @click="activeTab = tab.id"
        >
          {{ tab.label }}
        </button>
      </div>

      <div class="rw-vocab-grid">
        <div>
          <div class="rw-vocab-count-row">
            <span class="rw-vocab-count">{{ activeItem.count }}</span>
            <span class="rw-vocab-badge">{{ activeItem.badge }}</span>
          </div>
          <p class="rw-vocab-desc">{{ activeItem.desc }}</p>
        </div>

        <div>
          <p class="rw-coverage-label">覆盖范围</p>
          <div class="rw-vocab-tags">
            <span v-for="tag in activeItem.tags" :key="tag" class="rw-vocab-tag">
              {{ tag }}
            </span>
          </div>

          <div class="rw-progress-rows">
            <div v-for="row in progressRows" :key="row.label" class="rw-progress-row">
              <div class="rw-progress-label">
                <span>{{ row.label }}</span>
                <span>{{ row.percent }}%</span>
              </div>
              <div class="rw-progress-track">
                <span class="rw-progress-fill" :style="{ width: `${row.percent}%` }"></span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
  import { computed, shallowRef } from 'vue'

  type VocabularyId = 'gaokao' | 'cet' | 'postgrad' | 'toefl'

  interface VocabularyItem {
    id: VocabularyId
    label: string
    count: string
    desc: string
    tags: string[]
    badge: string
  }

  const vocabTabs: VocabularyItem[] = [
    {
      id: 'gaokao',
      label: '高考',
      count: '3,500词',
      desc: '覆盖教育部高考大纲词汇，按频率分层，读完高中适配材料即可系统掌握',
      tags: ['高频核心词', '阅读词汇', '写作搭配', '完形填空高频词'],
      badge: '最适合高一 · 高三',
    },
    {
      id: 'cet',
      label: '四六级',
      count: '5,500词',
      desc: '在高考基础上扩充大学英语要求词汇，聚焦阅读理解与翻译常考词型',
      tags: ['CET-4 核心', 'CET-6 扩展', '学术词汇', '短语动词'],
      badge: '大学必备',
    },
    {
      id: 'postgrad',
      label: '考研',
      count: '7,000词',
      desc: '涵盖考研英语一、英语二词汇范围，加强学术语篇和长难句阅读适应性',
      tags: ['阅读理解', '翻译高频词', '写作模板词', '完形填空'],
      badge: '研究生入学',
    },
    {
      id: 'toefl',
      label: '托福 / 雅思',
      count: '9,000+词',
      desc: '国际学术英语词汇，配合真实学术文章阅读，提升听说读写综合能力',
      tags: ['学术词汇 AWL', '托福高频词', '雅思阅读词', '口语地道表达'],
      badge: '出国留学',
    },
  ]

  const progressRows = [
    { label: '已收录', percent: 100 },
    { label: '已验证语境', percent: 82 },
    { label: '配套文章', percent: 74 },
  ]

  const activeTab = shallowRef<VocabularyId>('gaokao')
  const activeItem = computed(
    () => vocabTabs.find(item => item.id === activeTab.value) ?? vocabTabs[0]!
  )
</script>
