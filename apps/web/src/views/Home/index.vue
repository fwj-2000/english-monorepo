<template>
  <main class="rw-home">
    <HomeHeroSection @start="startLearning" @learn="scrollToWorkflow" />
    <HomeWorkflow />
    <HomeCapabilities />
    <HomeVocabulary />
    <HomeCta @start="startLearning" />
  </main>
</template>

<script setup lang="ts">
  import { useRouter } from 'vue-router'
  import { useLogin } from '@/hooks/useLogin'
  import { useUserStore } from '@/stores/user'
  import HomeHeroSection from './components/HomeHeroSection.vue'
  import HomeWorkflow from './components/HomeWorkflow.vue'
  import HomeCapabilities from './components/HomeCapabilities.vue'
  import HomeVocabulary from './components/HomeVocabulary.vue'
  import HomeCta from './components/HomeCta.vue'

  const router = useRouter()
  const userStore = useUserStore()
  const { login } = useLogin()

  const startLearning = () => {
    if (userStore.getUser) {
      void router.push('/courses/index')
      return
    }
    void login().catch(() => undefined)
  }

  const scrollToWorkflow = () => {
    document.querySelector('.rw-workflow')?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    })
  }
</script>
