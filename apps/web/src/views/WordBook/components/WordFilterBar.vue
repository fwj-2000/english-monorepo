<template>
  <div class="word-filter-bar">
    <div class="word-filter-search">
      <UiInput
        v-model="searchValue"
        label="搜索单词"
        placeholder="输入英文单词"
        prefix-icon="search"
        clearable
      />
    </div>

    <div class="word-filter-tags">
      <UiCheckbox v-model="gk" label="高考" />
      <UiCheckbox v-model="zk" label="中考" />
      <UiCheckbox v-model="gre" label="GRE" />
      <UiCheckbox v-model="toefl" label="TOEFL" />
      <UiCheckbox v-model="ielts" label="IELTS" />
      <UiCheckbox v-model="cet6" label="六级" />
      <UiCheckbox v-model="cet4" label="四级" />
      <UiCheckbox v-model="ky" label="考研" />
    </div>

    <div class="word-filter-actions">
      <UiButton variant="outline" @click="emit('clear')">清除</UiButton>
      <UiButton variant="secondary" @click="emit('search')">
        <RwIcon name="search" :size="16" />
        搜索
      </UiButton>
    </div>
  </div>
</template>

<script setup lang="ts">
  import { computed } from 'vue'
  import type { WordQuery } from '@en/common/word'
  import RwIcon from '@/components/RwIcon.vue'
  import UiButton from '@/components/ui/UiButton.vue'
  import UiCheckbox from '@/components/ui/UiCheckbox.vue'
  import UiInput from '@/components/ui/UiInput.vue'

  const query = defineModel<WordQuery>('query', { required: true })
  const emit = defineEmits<{
    search: []
    clear: []
  }>()

  type BooleanKey = 'gk' | 'zk' | 'gre' | 'toefl' | 'ielts' | 'cet6' | 'cet4' | 'ky'

  const createBooleanModel = (key: BooleanKey) =>
    computed({
      get: () => query.value[key] ?? false,
      set: value => {
        query.value[key] = value
      },
    })

  const searchValue = computed({
    get: () => query.value.word ?? '',
    set: value => {
      query.value.word = value
    },
  })

  const gk = createBooleanModel('gk')
  const zk = createBooleanModel('zk')
  const gre = createBooleanModel('gre')
  const toefl = createBooleanModel('toefl')
  const ielts = createBooleanModel('ielts')
  const cet6 = createBooleanModel('cet6')
  const cet4 = createBooleanModel('cet4')
  const ky = createBooleanModel('ky')
</script>

<style scoped>
  .word-filter-bar {
    display: flex;
    align-items: flex-end;
    gap: 14px;
    flex-wrap: wrap;
    margin-bottom: 24px;
    padding: 18px;
    border: 1px solid var(--rw-border);
    border-radius: var(--rw-radius-lg);
    background: var(--rw-card);
  }

  .word-filter-search {
    min-width: 270px;
    flex: 1;
  }

  .word-filter-tags {
    display: flex;
    align-items: center;
    gap: 10px 14px;
    flex-wrap: wrap;
  }

  .word-filter-actions {
    display: flex;
    gap: 8px;
  }

  @media (max-width: 700px) {
    .word-filter-search {
      width: 100%;
    }

    .word-filter-actions {
      width: 100%;
    }

    .word-filter-actions > * {
      flex: 1;
    }
  }
</style>
