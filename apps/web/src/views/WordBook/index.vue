<template>
  <main class="rw-page">
    <div class="rw-container">
      <UiPageHeader
        eyebrow="Vocabulary Library"
        title="词库列表"
        description="词典来源：牛津、柯林斯、BNC、FRQ、高考、中考、GRE、TOEFL、IELTS、大学英语六级、大学英语四级、考研"
      >
        <!-- <template #actions>
          <UiButton variant="outline" @click="getList">刷新</UiButton>
        </template> -->
      </UiPageHeader>

      <WordFilterBar v-model:query="query" @search="searchWord" @clear="clearFilters" />

      <p v-if="total > 0" class="word-total" aria-live="polite">
        共 <strong>{{ formattedTotal }}</strong> 个单词
        <span v-if="hasFilters" class="word-total-hint">（当前筛选结果）</span>
      </p>

      <UiAlert
        v-if="errorMessage"
        tone="error"
        title="词库加载失败"
        :description="errorMessage"
        closable
        class="word-error"
        @close="errorMessage = ''"
      />

      <WordList :words="list" :loading="isLoading" @play="playAudio" @reset="clearFilters" />

      <WordPagination
        v-model:current-page="query.page"
        v-model:page-size="query.pageSize"
        :total="total"
        :disabled="isLoading"
        @change="getList"
      />
    </div>
  </main>
</template>

<script setup lang="ts">
  import { computed, onMounted, ref, shallowRef } from 'vue'
  import type { WordQuery, WordList as WordListResponse } from '@en/common/word'
  import { getWordBookList } from '@/apis/word-book'
  import UiAlert from '@/components/ui/UiAlert.vue'
  import UiButton from '@/components/ui/UiButton.vue'
  import UiPageHeader from '@/components/ui/UiPageHeader.vue'
  import { useAudio } from '@/hooks/useAudio'
  import WordFilterBar from './components/WordFilterBar.vue'
  import WordList from './components/WordList.vue'
  import WordPagination from './components/WordPagination.vue'

  const { playAudio } = useAudio({})

  const list = ref<WordListResponse['list']>([])
  const total = ref<WordListResponse['total']>(0)
  const isLoading = shallowRef(false)
  const errorMessage = shallowRef('')
  const query = ref<WordQuery>({
    page: 1,
    pageSize: 12,
    word: '',
    gk: false,
    zk: false,
    gre: false,
    toefl: false,
    ielts: false,
    cet6: false,
    cet4: false,
    ky: false,
  })

  const formattedTotal = computed(() => total.value.toLocaleString('en-US'))

  const hasFilters = computed(
    () =>
      Boolean(query.value.word) ||
      ['gk', 'zk', 'gre', 'toefl', 'ielts', 'cet6', 'cet4', 'ky'].some(
        key => query.value[key as keyof WordQuery] === true
      )
  )

  const searchWord = () => {
    query.value.page = 1
    void getList()
  }

  const clearFilters = () => {
    query.value = {
      page: 1,
      pageSize: query.value.pageSize,
      word: '',
      gk: false,
      zk: false,
      gre: false,
      toefl: false,
      ielts: false,
      cet6: false,
      cet4: false,
      ky: false,
    }
    void getList()
  }

  const getList = async () => {
    isLoading.value = true
    errorMessage.value = ''
    try {
      const response = await getWordBookList(query.value)
      if (response.success) {
        total.value = response.data.total
        list.value = response.data.list
      } else {
        errorMessage.value = response.message
      }
    } catch {
      errorMessage.value = '暂时无法获取词库，请稍后重试'
    } finally {
      isLoading.value = false
    }
  }

  onMounted(() => {
    void getList()
  })
</script>

<style scoped>
  .word-error {
    margin-bottom: 18px;
  }

  .word-total {
    margin: 0 0 16px;
    color: var(--rw-muted);
    font-family: var(--font-read-sans);
    font-size: 13px;
    line-height: 1.5;
  }

  .word-total strong {
    color: var(--rw-green);
    font-family: var(--font-read-serif);
    font-size: 16px;
    font-weight: 600;
  }

  .word-total-hint {
    color: var(--rw-muted);
    opacity: 0.85;
  }
</style>
