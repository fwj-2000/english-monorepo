<template>
  <UiModal v-model="isShowLogin" title="登录 / 注册" description="开始你的英语学习之旅">
    <div class="auth-tabs" role="tablist" aria-label="登录方式">
      <button
        type="button"
        role="tab"
        :aria-selected="loginType === 'login'"
        :class="['auth-tab', { 'auth-tab-active': loginType === 'login' }]"
        @click="loginType = 'login'"
      >
        登录
      </button>
      <button
        type="button"
        role="tab"
        :aria-selected="loginType === 'register'"
        :class="['auth-tab', { 'auth-tab-active': loginType === 'register' }]"
        @click="loginType = 'register'"
      >
        注册
      </button>
    </div>

    <UiAlert
      v-if="providerNotice"
      tone="info"
      title="第三方登录暂未接入"
      description="该入口目前仅作为占位，后续接入后可直接使用。"
      closable
      class="auth-provider-notice"
      @close="providerNotice = false"
    />

    <LoginForm v-if="loginType === 'login'" />
    <RegisterForm v-else />

    <AuthProviderRow @select="providerNotice = true" />
  </UiModal>
</template>

<script setup lang="ts">
  import { inject, ref, shallowRef } from 'vue'
  import { IS_SHOW_LOGIN } from './type'
  import type { LoginType } from './type'
  import AuthProviderRow from './AuthProviderRow.vue'
  import LoginForm from './LoginForm.vue'
  import RegisterForm from './RegisterForm.vue'
  import UiAlert from '@/components/ui/UiAlert.vue'
  import UiModal from '@/components/ui/UiModal.vue'

  const isShowLogin = inject(IS_SHOW_LOGIN, ref(false))
  const loginType = ref<LoginType>('login')
  const providerNotice = shallowRef(false)
</script>

<style scoped>
  .auth-tabs {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    margin-bottom: 24px;
    border: 1px solid var(--rw-border);
    border-radius: var(--rw-radius-md);
    overflow: hidden;
  }

  .auth-tab {
    min-height: 42px;
    border: 0;
    background: var(--rw-card);
    color: var(--rw-muted);
    font-family: var(--font-read-sans);
    font-size: 14px;
    cursor: pointer;
    transition:
      background-color 0.15s ease,
      color 0.15s ease;
  }

  .auth-tab-active {
    background: var(--rw-green-light);
    color: var(--rw-green);
    font-weight: 600;
  }

  .auth-provider-notice {
    margin-bottom: 16px;
  }
</style>
