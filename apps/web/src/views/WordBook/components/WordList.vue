<template>
  <div>
    <WordSkeleton v-if="loading" />
    <WordEmpty v-else-if="words.length === 0" @reset="emit('reset')" />

    <template v-else>
      <div class="word-table-wrap">
        <table class="word-table">
          <thead>
            <tr>
              <th scope="col">单词</th>
              <th scope="col">音标</th>
              <th scope="col">释义</th>
              <th scope="col">翻译</th>
              <th scope="col">标签</th>
              <th scope="col">发音</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="word in words" :key="word.id">
              <td class="word-cell-word">{{ word.word }}</td>
              <td>{{ word.phonetic }}</td>
              <td class="word-cell-ellipsis">{{ word.definition }}</td>
              <td class="word-cell-ellipsis">{{ word.translation }}</td>
              <td>
                <div class="word-table-tags">
                  <UiBadge v-for="tag in tagsFor(word)" :key="tag" tone="green">
                    {{ tag }}
                  </UiBadge>
                </div>
              </td>
              <td>
                <button
                  class="word-cell-action"
                  type="button"
                  aria-label="播放发音"
                  @click="emit('play', word.word)"
                >
                  <RwIcon name="volume" :size="16" />
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="word-mobile-list">
        <WordCard v-for="word in words" :key="word.id" :word="word" @play="emit('play', $event)" />
      </div>
    </template>
  </div>
</template>

<script setup lang="ts">
  import type { Word, WordList as WordListType } from '@en/common/word'
  import RwIcon from '@/components/RwIcon.vue'
  import UiBadge from '@/components/ui/UiBadge.vue'
  import WordCard from './WordCard.vue'
  import WordEmpty from './WordEmpty.vue'
  import WordSkeleton from './WordSkeleton.vue'

  const props = withDefaults(
    defineProps<{
      words: WordListType['list']
      loading?: boolean
    }>(),
    {
      loading: false,
    }
  )

  const emit = defineEmits<{
    play: [word: string]
    reset: []
  }>()

  const tagsFor = (word: Word) => {
    const values: Array<[boolean | undefined, string]> = [
      [word.gk, '高考'],
      [word.zk, '中考'],
      [word.gre, 'GRE'],
      [word.toefl, 'TOEFL'],
      [word.ielts, 'IELTS'],
      [word.cet6, '六级'],
      [word.cet4, '四级'],
      [word.ky, '考研'],
    ]
    return values.filter(([enabled]) => enabled).map(([, label]) => label)
  }
</script>

<style scoped>
  .word-table-wrap {
    overflow-x: auto;
    border: 1px solid var(--rw-border);
    border-radius: var(--rw-radius-lg);
    background: var(--rw-card);
  }

  .word-table {
    width: 100%;
    min-width: 760px;
    border-collapse: collapse;
    font-family: var(--font-read-sans);
    font-size: 13px;
  }

  .word-table th,
  .word-table td {
    padding: 13px 14px;
    border-bottom: 1px solid var(--rw-border);
    text-align: left;
    vertical-align: top;
  }

  .word-table th {
    color: var(--rw-muted);
    font-size: 12px;
    font-weight: 500;
    background: var(--rw-paper);
  }

  .word-table tr:last-child td {
    border-bottom: 0;
  }

  .word-table tbody tr:hover {
    background: var(--rw-green-light);
  }

  .word-cell-word {
    color: var(--rw-green);
    font-family: var(--font-read-serif);
    font-size: 16px;
    font-weight: 600;
  }

  .word-cell-ellipsis {
    max-width: 230px;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .word-table-tags {
    display: flex;
    gap: 4px;
    flex-wrap: wrap;
  }

  .word-cell-action {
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

  .word-cell-action:hover {
    background: var(--rw-green-light);
    color: var(--rw-green);
  }

  .word-mobile-list {
    display: none;
  }

  @media (max-width: 760px) {
    .word-table-wrap {
      display: none;
    }

    .word-mobile-list {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 12px;
    }
  }

  @media (max-width: 520px) {
    .word-mobile-list {
      grid-template-columns: minmax(0, 1fr);
    }
  }
</style>
