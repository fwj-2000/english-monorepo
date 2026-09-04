<template>
  <footer class="rw-footer">
    <div class="rw-container rw-footer-inner">
      <span class="rw-footer-logo">ReadWord</span>
      <nav class="rw-footer-nav" aria-label="页脚导航">
        <button
          v-for="item in links"
          :key="item.label"
          class="rw-footer-link"
          type="button"
          @click="handleNavigate(item.target)"
        >
          {{ item.label }}
        </button>
      </nav>
      <span class="rw-copyright">© 2026 ReadWord. All rights reserved.</span>
    </div>
  </footer>
</template>

<script setup lang="ts">
  import { nextTick } from 'vue'
  import { useRouter } from 'vue-router'

  type FooterTarget = 'workflow' | 'wordbook' | 'courses' | 'home'

  const router = useRouter()
  const links: Array<{ label: string; target: FooterTarget }> = [
    { label: '学习方法', target: 'workflow' },
    { label: '词库', target: 'wordbook' },
    { label: '课程', target: 'courses' },
    { label: '关于我们', target: 'home' },
    { label: '使用条款', target: 'home' },
  ]

  const handleNavigate = async (target: FooterTarget) => {
    if (target === 'wordbook') {
      await router.push('/word-book/index')
      return
    }
    if (target === 'courses') {
      await router.push('/courses/index')
      return
    }
    if (target === 'workflow') {
      if (router.currentRoute.value.path !== '/') {
        await router.push('/')
      }
      await nextTick()
      document.querySelector('.rw-workflow')?.scrollIntoView({ behavior: 'smooth' })
      return
    }
    if (router.currentRoute.value.path !== '/') {
      await router.push('/')
    }
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }
</script>
