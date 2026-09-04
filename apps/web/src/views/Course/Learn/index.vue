<template>
  <main class="rw-page">
    <div class="rw-container">
      <UiPageHeader :title="title" description="请根据释义和翻译拼写单词" />

      <UiAlert
        v-if="notice"
        :tone="notice.tone"
        :title="notice.title"
        :description="notice.description"
        closable
        class="learn-notice"
        @close="notice = null"
      />

      <UiSkeleton v-if="isLoading" variant="lines" :lines="10" />

      <UiEmpty
        v-else-if="list.length === 0"
        icon="book"
        title="暂无单词"
        description="你还没有购买该课程，或课程暂时没有可学习的单词"
      >
        <UiButton variant="outline" @click="goBack">返回课程</UiButton>
      </UiEmpty>

      <template v-else>
        <div v-if="currentIndex >= list.length" class="learn-finished">
          <div class="learn-finished-icon">
            <RwIcon name="check-circle" :size="30" />
          </div>
          <h2>本组 {{ list.length }} 个词已学完</h2>
          <p>完成本组学习后，可以继续下一组单词。</p>
          <UiButton @click="saveWordMaster">再练一组</UiButton>
        </div>

        <article v-else class="learn-card">
          <div class="learn-card-top">
            <span>第 {{ currentIndex + 1 }} / {{ list.length }} 个</span>
            <UiButton
              variant="ghost"
              size="icon"
              :aria-label="isWordBlurred ? '显示单词' : '隐藏单词'"
              @click="isWordBlurred = !isWordBlurred"
            >
              <RwIcon :name="isWordBlurred ? 'eye' : 'eye-off'" :size="17" />
            </UiButton>
          </div>

          <div class="learn-word-visual">
            <div
              :class="['learn-word', { 'learn-word-blurred': isWordBlurred }]"
              :aria-hidden="isWordBlurred"
            >
              <h2>{{ currentWord?.word }}</h2>
              <div class="learn-word-meta">
                <span v-if="currentWord?.phonetic">{{ currentWord.phonetic }}</span>
                <button
                  v-if="currentWord?.word"
                  class="learn-audio"
                  type="button"
                  aria-label="播放发音"
                  @click="playAudio(currentWord!.word)"
                >
                  <RwIcon name="volume" :size="17" />
                </button>
              </div>
            </div>
          </div>

          <div class="learn-detail">
            <p class="learn-detail-label">释义</p>
            <p class="learn-detail-value">{{ currentWord?.definition }}</p>
          </div>
          <div class="learn-detail">
            <p class="learn-detail-label">翻译</p>
            <p class="learn-detail-value">{{ currentWord?.translation }}</p>
          </div>

          <div class="learn-spelling">
            <p class="learn-detail-label">拼写</p>
            <div class="learn-spelling-inputs">
              <input
                v-for="(item, index) in wordList"
                :key="index"
                ref="inputRefs"
                v-model="item.input"
                type="text"
                maxlength="1"
                :class="{
                  'learn-input-correct': item.isTrue === true,
                  'learn-input-wrong': item.isTrue === false,
                }"
                @input="onInput(index)"
                @keydown="onKeyDown(index, $event)"
              />
            </div>
          </div>

          <div class="learn-actions">
            <UiButton variant="outline" @click="pagePrev">上一个</UiButton>
            <UiButton @click="pageNext">下一个</UiButton>
          </div>
        </article>
      </template>
    </div>
  </main>
</template>

<script setup lang="ts">
  import { computed, nextTick, onMounted, ref, shallowRef, useTemplateRef, watch } from 'vue'
  import { useRoute, useRouter } from 'vue-router'
  import type { Word } from '@en/common/word'
  import RwIcon from '@/components/RwIcon.vue'
  import UiAlert from '@/components/ui/UiAlert.vue'
  import UiButton from '@/components/ui/UiButton.vue'
  import UiEmpty from '@/components/ui/UiEmpty.vue'
  import UiPageHeader from '@/components/ui/UiPageHeader.vue'
  import UiSkeleton from '@/components/ui/UiSkeleton.vue'
  import { useAudio } from '@/hooks/useAudio'
  import { useUserStore } from '@/stores/user'
  import { getWordList, saveWordMaster as saveWordMasterApi } from '@/apis/learn'

  interface WordItem {
    word: string
    input: string
    isTrue: boolean | undefined
  }

  type Notice = {
    tone: 'success' | 'error'
    title: string
    description?: string
  }

  const route = useRoute()
  const router = useRouter()
  const userStore = useUserStore()
  const { playAudio } = useAudio({})
  const inputRefs = useTemplateRef<HTMLInputElement[]>('inputRefs')

  const title = String(route.params.title || '我的课程')
  const isLoading = shallowRef(false)
  const list = ref<Word[]>([])
  const currentIndex = shallowRef(0)
  const isWordBlurred = shallowRef(true)
  const wordList = ref<WordItem[]>([])
  const notice = shallowRef<Notice | null>(null)

  const currentWord = computed<Word | undefined>(() => list.value[currentIndex.value])

  watch(
    currentWord,
    () => {
      isWordBlurred.value = true
      const current = currentWord.value?.word || ''
      wordList.value = Array.from(current).map(item => ({
        word: item,
        input: '',
        isTrue: undefined,
      }))
    },
    { immediate: true }
  )

  const goBack = () => {
    void router.push('/courses/index')
  }

  const pagePrev = () => {
    if (currentIndex.value <= 0) return
    currentIndex.value -= 1
  }

  const pageNext = () => {
    if (wordList.value.some(item => !item.isTrue)) {
      notice.value = {
        tone: 'error',
        title: '请先完成拼写',
        description: '所有字母都正确后再进入下一个单词。',
      }
      return
    }
    notice.value = null
    currentIndex.value += 1
  }

  const saveWordMaster = async () => {
    if (!currentWord.value) return
    const wordIds = list.value.map(item => item.id)
    const response = await saveWordMasterApi(wordIds)
    if (response.success) {
      currentIndex.value = 0
      userStore.updateUserWordNumber(response.data.wordNumber)
      notice.value = {
        tone: 'success',
        title: '本组已保存',
        description: response.message,
      }
      await getWordListData()
    } else {
      notice.value = {
        tone: 'error',
        title: '保存失败',
        description: response.message,
      }
    }
  }

  const onInput = (index: number) => {
    const current = wordList.value[index]
    if (!current) return
    current.isTrue = current.word === current.input
    void nextTick(() => {
      const inputs = inputRefs.value ?? []
      const nextInput = inputs[index + 1]
      if (index < inputs.length - 1 && nextInput) nextInput.focus()
    })
  }

  const onKeyDown = (index: number, event: KeyboardEvent) => {
    const current = wordList.value[index]
    if (!current) return
    if (event.key === 'Backspace') {
      event.preventDefault()
      current.input = ''
      current.isTrue = undefined
      void nextTick(() => {
        const inputs = inputRefs.value ?? []
        const previousInput = inputs[index - 1]
        if (index > 0 && previousInput) previousInput.focus()
      })
      return
    }

    if (event.key.length === 1 && !event.ctrlKey && !event.metaKey && !event.altKey) {
      const nextCurrent = wordList.value[index + 1]
      if (current.input && index < wordList.value.length - 1 && nextCurrent) {
        event.preventDefault()
        nextCurrent.input = event.key
        nextCurrent.isTrue = nextCurrent.word === event.key
        void nextTick(() => {
          const inputs = inputRefs.value ?? []
          const nextInput = inputs[index + 1]
          if (nextInput) nextInput.focus()
        })
      }
    }
  }

  const getWordListData = async () => {
    isLoading.value = true
    notice.value = null
    try {
      const response = await getWordList(String(route.params.courseId))
      if (response.success) {
        list.value = response.data
      } else {
        notice.value = {
          tone: 'error',
          title: '加载失败',
          description: response.message,
        }
      }
    } catch {
      notice.value = {
        tone: 'error',
        title: '加载失败',
        description: '网络异常，请稍后重试',
      }
    } finally {
      isLoading.value = false
    }
  }

  onMounted(() => {
    void getWordListData()
  })
</script>

<style scoped>
  .learn-notice {
    margin-bottom: 18px;
  }

  .learn-finished {
    display: flex;
    align-items: center;
    flex-direction: column;
    justify-content: center;
    min-height: 300px;
    padding: 36px;
    text-align: center;
  }

  .learn-finished-icon {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 64px;
    height: 64px;
    margin-bottom: 18px;
    border-radius: var(--rw-radius-lg);
    background: var(--rw-green-light);
    color: var(--rw-green);
  }

  .learn-finished h2 {
    margin: 0;
    color: var(--rw-ink);
    font-family: var(--font-read-serif);
    font-size: 24px;
  }

  .learn-finished p {
    margin: 10px 0 22px;
    color: var(--rw-muted);
    font-family: var(--font-read-sans);
  }

  .learn-card {
    padding: 28px;
    border: 1px solid var(--rw-border);
    border-radius: var(--rw-radius-lg);
    background: var(--rw-card);
    box-shadow: var(--rw-shadow-sm);
  }

  .learn-card-top {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
    margin-bottom: 20px;
    color: var(--rw-muted);
    font-family: var(--font-read-sans);
    font-size: 13px;
  }

  .learn-word-visual {
    display: flex;
    justify-content: center;
    margin: 12px 0 26px;
  }

  .learn-word {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 8px;
    min-height: 60px;
    text-align: center;
    transition:
      filter 0.2s ease,
      opacity 0.2s ease;
  }

  .learn-word-blurred {
    filter: blur(7px);
    opacity: 0.55;
    user-select: none;
  }

  .learn-word h2 {
    margin: 0;
    color: var(--rw-green);
    font-family: var(--font-read-serif);
    font-size: 36px;
  }

  .learn-word-meta {
    display: flex;
    align-items: center;
    gap: 8px;
    color: var(--rw-muted);
    font-family: var(--font-read-sans);
  }

  .learn-audio {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 30px;
    height: 30px;
    border: 0;
    border-radius: 6px;
    background: transparent;
    color: var(--rw-muted);
    cursor: pointer;
  }

  .learn-audio:hover {
    background: var(--rw-green-light);
    color: var(--rw-green);
  }

  .learn-detail,
  .learn-spelling {
    margin-top: 14px;
    padding: 14px 16px;
    border: 1px solid var(--rw-border);
    border-radius: var(--rw-radius-md);
    background: var(--rw-paper);
  }

  .learn-detail-label {
    margin: 0 0 7px;
    color: var(--rw-muted);
    font-family: var(--font-read-sans);
    font-size: 12px;
  }

  .learn-detail-value {
    margin: 0;
    color: var(--rw-ink);
    font-family: var(--font-read-sans);
    font-size: 14px;
    line-height: 1.6;
    white-space: pre-line;
  }

  .learn-spelling-inputs {
    display: flex;
    justify-content: center;
    gap: 8px;
    flex-wrap: wrap;
    margin-top: 10px;
  }

  .learn-spelling-inputs input {
    width: 38px;
    height: 42px;
    border: 0;
    border-bottom: 2px solid var(--rw-border);
    background: transparent;
    color: var(--rw-ink);
    font-family: var(--font-read-sans);
    font-size: 24px;
    text-align: center;
    outline: 0;
  }

  .learn-spelling-inputs input:focus {
    border-color: var(--rw-green);
  }

  .learn-input-correct {
    border-color: var(--rw-green) !important;
  }

  .learn-input-wrong {
    border-color: var(--rw-danger) !important;
  }

  .learn-actions {
    display: flex;
    justify-content: flex-end;
    gap: 10px;
    margin-top: 22px;
  }
</style>
