<template>
  <UiCard hover class="word-card">
    <div class="word-card-head">
      <div class="word-card-word">
        <strong>{{ word.word }}</strong>
        <span>{{ word.phonetic }}</span>
      </div>
      <button
        class="word-card-audio"
        type="button"
        aria-label="播放发音"
        @click="emit('play', word.word)"
      >
        <RwIcon name="volume" :size="17" />
      </button>
    </div>

    <p v-if="word.definition" class="word-card-definition">{{ word.definition }}</p>
    <p v-if="word.translation" class="word-card-translation">{{ word.translation }}</p>

    <div class="word-card-tags">
      <UiBadge v-for="tag in tags" :key="tag" tone="green">{{ tag }}</UiBadge>
    </div>
  </UiCard>
</template>

<script setup lang="ts">
  import { computed } from 'vue'
  import type { Word } from '@en/common/word'
  import RwIcon from '@/components/RwIcon.vue'
  import UiBadge from '@/components/ui/UiBadge.vue'
  import UiCard from '@/components/ui/UiCard.vue'

  const props = defineProps<{
    word: Word
  }>()

  const emit = defineEmits<{
    play: [word: string]
  }>()

  const tags = computed(() => {
    const values: Array<[boolean | undefined, string]> = [
      [props.word.gk, '高考'],
      [props.word.zk, '中考'],
      [props.word.gre, 'GRE'],
      [props.word.toefl, 'TOEFL'],
      [props.word.ielts, 'IELTS'],
      [props.word.cet6, '六级'],
      [props.word.cet4, '四级'],
      [props.word.ky, '考研'],
    ]
    return values.filter(([enabled]) => enabled).map(([, label]) => label)
  })
</script>

<style scoped>
  .word-card {
    height: 100%;
  }

  .word-card-head {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 12px;
  }

  .word-card-word {
    display: flex;
    flex-direction: column;
    gap: 4px;
    min-width: 0;
  }

  .word-card-word strong {
    color: var(--rw-green);
    font-family: var(--font-read-serif);
    font-size: 20px;
  }

  .word-card-word span {
    color: var(--rw-muted);
    font-family: var(--font-read-sans);
    font-size: 12px;
  }

  .word-card-audio {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 32px;
    height: 32px;
    flex-shrink: 0;
    border: 0;
    border-radius: 6px;
    background: transparent;
    color: var(--rw-muted);
    cursor: pointer;
  }

  .word-card-audio:hover {
    background: var(--rw-green-light);
    color: var(--rw-green);
  }

  .word-card-definition {
    margin: 16px 0 0;
    color: var(--rw-ink);
    font-family: var(--font-read-sans);
    font-size: 14px;
    line-height: 1.6;
  }

  .word-card-translation {
    margin: 7px 0 0;
    color: var(--rw-muted);
    font-family: var(--font-read-sans);
    font-size: 13px;
    line-height: 1.6;
  }

  .word-card-tags {
    display: flex;
    gap: 6px;
    flex-wrap: wrap;
    margin-top: 16px;
  }
</style>
