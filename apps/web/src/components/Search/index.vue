<template>
  <div v-if="isShow" class="rw-search-mask fixed inset-0 w-full h-full z-40 blur-sm" />
  <Transition name="fade">
    <div v-if="isShow" class="fixed inset-0 z-50 p-30 pt-20">
      <div
        :class="wordList.length > 0 ? 'rw-search-box-flat-bottom' : 'rw-search-box-full'"
        class="rw-search-box flex items-center gap-2 w-1/2 mx-auto p-3"
      >
        <el-icon size="20">
          <Search />
        </el-icon>
        <input
          v-focus
          placeholder="搜索"
          type="text"
          v-model="search"
          class="rw-search-input w-full h-full text-sm border-none rounded-lg p-2 focus:outline-none"
        />
      </div>
      <div v-if="wordList.length > 0" class="rw-search-results w-1/2 mx-auto max-h-125 overflow-y-auto">
        <div
          @click="copyWord(item.word)"
          v-for="item in wordList"
          :key="item.id"
          class="rw-search-item p-4 cursor-pointer"
        >
          <div class="rw-search-item-word text-sm font-semibold mb-1">{{ item.word }}</div>
          <div
            v-html="item.translation"
            class="rw-search-item-translation text-sm mb-1 overflow-hidden line-clamp-2"
          />
        </div>
      </div>
    </div>
  </Transition>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { Search } from '@element-plus/icons-vue'
import type { Word } from '@en/common/word'
import { getWordBookList } from '@/apis/word-book'
import { ElMessage } from 'element-plus'
import { useDebouncedRef } from '@/hooks/useDebouncedRef'
const wordList = ref<Word[]>([]) //搜索结果
const isShow = ref(false) //用来展示弹框的显示和隐藏的

// let timer: ReturnType<typeof setTimeout> | null = null
// const search = customRef((track, trigger) => {
//   let value = '' //默认值
//   return {
//     get() {
//       track() //告诉vue追踪value的值
//       return value
//     },
//     set(newValue: string) {
//       value = newValue
//       if (timer) {
//         clearTimeout(timer)
//       }
//       timer = setTimeout(() => {
//         console.log(value)
//         if (isShow.value) getList()
//         trigger() //告诉vue触发value的值，从而触发依赖
//       }, 500)
//     },
//   }
// }) //搜索的一个值
const search = useDebouncedRef('', 500, (val) => {
  if (isShow.value) getList()
})

const getList = async () => {
  const res = await getWordBookList({ word: search.value, page: 1, pageSize: 20 })
  if (res.success) {
    wordList.value = res.data.list
  }
}
const copyWord = (word: string) => {
  try {
    navigator.clipboard.writeText(word) //localhost  / https
    ElMessage.success('复制成功')
  } catch (error) {
    ElMessage.error('复制失败')
  }
}
window.addEventListener('keydown', (e: KeyboardEvent) => {
  if (e.key === 'f' && e.ctrlKey) {
    e.preventDefault()
    isShow.value = true
    document.body.style.overflow = 'hidden'
  }
  if (e.key === 'Escape') {
    isShow.value = false
    search.value = ''
    document.body.style.overflow = 'auto'
  }
})
</script>

<style scoped>
.rw-search-mask {
  background: #000;
  opacity: 0.3;
}

:root[data-theme='dark'] .rw-search-mask {
  opacity: 0.5;
}

.rw-search-box-full {
  border: 1px solid var(--rw-border);
  border-radius: 10px;
  background: var(--rw-card);
  box-shadow: var(--rw-shadow-md);
  color: var(--rw-muted);
}

.rw-search-box-flat-bottom {
  border: 1px solid var(--rw-border);
  border-radius: 10px 10px 0 0;
  background: var(--rw-card);
  box-shadow: var(--rw-shadow-md);
  color: var(--rw-muted);
}

.rw-search-input {
  background: transparent;
  color: var(--rw-ink);
  font-family: var(--font-read-sans);
}

.rw-search-input::placeholder {
  color: var(--rw-muted);
}

.rw-search-results {
  border: 1px solid var(--rw-border);
  border-top: 0;
  border-radius: 0 0 10px 10px;
  background: var(--rw-card);
  box-shadow: var(--rw-shadow-md);
}

.rw-search-item {
  border-top: 1px solid var(--rw-border);
  background: transparent;
  color: var(--rw-ink);
  transition: background-color 0.15s ease;
}

.rw-search-item:hover {
  background: var(--rw-green-light);
}

.rw-search-item-word {
  color: var(--rw-green);
}

.rw-search-item-translation {
  color: var(--rw-muted);
}

.fade-enter-active,
.fade-leave-active {
  transition: all 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
  transform: scale(0.5);
}

.fade-enter-to,
.fade-leave-from {
  opacity: 1;
  transform: scale(1);
}
</style>
