<template>
  <main class="rw-page">
    <div class="rw-container">
      <CoursePageHeader />

      <div class="course-tabs" role="tablist" aria-label="课程类型">
        <button v-for="tab in visibleTabs" :key="tab.value" type="button" role="tab"
          :aria-selected="currentTab === tab.value"
          :class="['course-tab', { 'course-tab-active': currentTab === tab.value }]" @click="setTab(tab.value)">
          {{ tab.label }}
        </button>
      </div>

      <UiAlert v-if="errorMessage" tone="error" title="课程加载失败" :description="errorMessage" closable class="course-error"
        @close="errorMessage = ''" />

      <CourseGrid :items="courses" :loading="isLoading" :mode="currentTab" @action="openPay"
        @reset="handleEmptyAction" />
    </div>

    <CoursePay v-model="payVisible" :course="selectedCourse" />
  </main>
</template>

<script setup lang="ts">
import { computed, onMounted, shallowRef } from 'vue'
import { useRouter } from 'vue-router'
import type { Course, CourseList } from '@en/common/course'
import { getCourseList, getMyCourse } from '@/apis/course'
import UiAlert from '@/components/ui/UiAlert.vue'
import { useLogin } from '@/hooks/useLogin'
import { useUserStore } from '@/stores/user'
import CourseGrid from './components/CourseGrid.vue'
import CoursePageHeader from './components/CoursePageHeader.vue'
import CoursePay from './components/Pay.vue'

type CourseTab = 'list' | 'my'

const router = useRouter()
const userStore = useUserStore()
const { login } = useLogin()

const courses = shallowRef<CourseList>([])
const currentTab = shallowRef<CourseTab>('list')
const isLoading = shallowRef(false)
const errorMessage = shallowRef('')
const payVisible = shallowRef(false)
const selectedCourse = shallowRef<Course | null>(null)

const tabs: Array<{ value: CourseTab; label: string }> = [
  { value: 'list', label: '精选课程' },
  { value: 'my', label: '我的课程' },
]

const visibleTabs = computed(() =>
  userStore.getUser ? tabs : tabs.filter(tab => tab.value === 'list')
)

const getList = async () => {
  isLoading.value = true
  errorMessage.value = ''
  try {
    const response = currentTab.value === 'list' ? await getCourseList() : await getMyCourse()
    courses.value = response.data
    if (!response.success) errorMessage.value = response.message
  } catch {
    errorMessage.value = '暂时无法获取课程，请稍后重试'
  } finally {
    isLoading.value = false
  }
}

const setTab = (tab: CourseTab) => {
  currentTab.value = tab
  void getList()
}

const handleEmptyAction = () => {
  if (currentTab.value === 'my') {
    setTab('list')
  } else {
    void getList()
  }
}

const openPay = async (course: Course) => {
  try {
    await login()
  } catch {
    return
  }
  if (!userStore.getUser) return

  if (currentTab.value === 'list') {
    selectedCourse.value = course
    payVisible.value = true
  } else {
    await router.push(`/courses/learn/${course.id}/${course.name}`)
  }
}

onMounted(() => {
  void getList()
})
</script>

<style scoped>
.course-tabs {
  display: flex;
  gap: 8px;
  margin-bottom: 24px;
}

.course-tab {
  min-height: 38px;
  padding: 0 16px;
  border: 1px solid var(--rw-border);
  border-radius: var(--rw-radius-md);
  background: var(--rw-card);
  color: var(--rw-muted);
  font-family: var(--font-read-sans);
  font-size: 13px;
  cursor: pointer;
  transition:
    background-color 0.15s ease,
    border-color 0.15s ease,
    color 0.15s ease;
}

.course-tab-active {
  border-color: var(--rw-green);
  background: var(--rw-green-light);
  color: var(--rw-green);
  font-weight: 600;
}

.course-error {
  margin-bottom: 18px;
}
</style>
