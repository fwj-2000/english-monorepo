<template>
  <header class="rw-header">
    <div class="rw-container rw-header-inner">
      <button class="rw-logo" type="button" @click="gotoPath('/')">ReadWord</button>

      <nav class="rw-nav" aria-label="主导航">
        <button
          v-for="route in routes"
          :key="route.path"
          type="button"
          :class="['rw-nav-button', { 'rw-nav-active': isActive(route.path) }]"
          @click="gotoPath(route.path)"
        >
          {{ route.name }}
        </button>
      </nav>

      <div class="rw-header-actions">
        <button
          class="rw-theme-toggle"
          type="button"
          :aria-label="isDark ? '切换浅色模式' : '切换暗色模式'"
          @click="toggleTheme"
        >
          <RwIcon :name="isDark ? 'sun' : 'moon'" :size="16" />
        </button>

        <template v-if="!isLoggedIn">
          <button class="rw-login-link" type="button" @click="openLogin">登录</button>
          <button class="rw-btn-primary rw-btn-small" type="button" @click="startLearning">
            免费开始
          </button>
        </template>

        <template v-else>
          <button class="rw-btn-primary rw-btn-small" type="button" @click="startLearning">
            继续学习
          </button>
          <details class="rw-user-menu">
            <summary class="rw-user-summary">
              <img :src="avatar" alt="" />
              <span class="rw-user-name">{{ userStore.getUser?.name ?? '用户' }}</span>
            </summary>
            <div class="rw-user-menu-panel">
              <button type="button" @click="router.push('/setting/index')">个人资料</button>
              <button type="button" @click="logout">退出登录</button>
            </div>
          </details>
        </template>
      </div>

      <div class="rw-mobile-actions">
        <button
          class="rw-theme-toggle"
          type="button"
          :aria-label="isDark ? '切换浅色模式' : '切换暗色模式'"
          @click="toggleTheme"
        >
          <RwIcon :name="isDark ? 'sun' : 'moon'" :size="16" />
        </button>
        <button
          class="rw-hamburger"
          type="button"
          aria-label="菜单"
          :aria-expanded="menuOpen"
          @click="menuOpen = !menuOpen"
        >
          <RwIcon :name="menuOpen ? 'close' : 'menu'" :size="20" />
        </button>
      </div>
    </div>

    <Transition name="rw-menu">
      <nav v-if="menuOpen" class="rw-mobile-menu" aria-label="移动端导航">
        <button
          v-for="route in routes"
          :key="route.path"
          class="rw-mobile-nav-button"
          type="button"
          @click="gotoMobilePath(route.path)"
        >
          {{ route.name }}
        </button>
        <button v-if="!isLoggedIn" class="rw-mobile-nav-button" type="button" @click="openLogin">
          登录
        </button>
        <button class="rw-btn-primary" type="button" @click="startLearning">
          {{ isLoggedIn ? '继续学习' : '免费开始学习' }}
        </button>
      </nav>
    </Transition>
  </header>
</template>

<script setup lang="ts">
  import { computed, shallowRef, watch } from 'vue'
  import { useRouter } from 'vue-router'
  import RwIcon from '@/components/RwIcon.vue'
  import { useAvatar } from '@/hooks/useAvatar'
  import { useLogin } from '@/hooks/useLogin'
  import { useTheme } from '@/hooks/useTheme'
  import { useUserStore } from '@/stores/user'

  const routes = [
    { path: '/', name: '主页', isAuth: false },
    { path: '/chat/index', name: 'AI', isAuth: true },
    { path: '/word-book/index', name: '词库', isAuth: false },
    { path: '/courses/index', name: '课程', isAuth: false },
    { path: '/setting/index', name: '设置', isAuth: true },
  ]

  const router = useRouter()
  const userStore = useUserStore()
  const { avatar } = useAvatar()
  const { login, logout } = useLogin()
  const { isDark, toggleTheme } = useTheme()

  const currentPath = shallowRef('')
  const menuOpen = shallowRef(false)
  const isLoggedIn = computed(() => Boolean(userStore.getUser))

  watch(
    () => router.currentRoute.value,
    route => {
      currentPath.value = route.path
    },
    { immediate: true }
  )

  const isActive = (path: string) => currentPath.value === path

  const openLogin = () => {
    void login().catch(() => undefined)
  }

  const startLearning = () => {
    if (isLoggedIn.value) {
      void router.push('/courses/index')
      return
    }
    openLogin()
  }

  const gotoPath = async (path: string) => {
    const route = routes.find(item => item.path === path)
    if (route?.isAuth && !isLoggedIn.value) {
      openLogin()
      return
    }
    await router.push(path)
  }

  const gotoMobilePath = async (path: string) => {
    menuOpen.value = false
    await gotoPath(path)
  }
</script>
