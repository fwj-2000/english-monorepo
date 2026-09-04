<template>
  <form class="auth-form" @submit.prevent="handleLogin">
    <UiInput
      v-model="form.phone"
      label="手机号"
      type="tel"
      placeholder="请输入手机号"
      :maxlength="11"
      autocomplete="tel"
      prefix-icon="phone"
      :error="errors.phone"
    />
    <UiInput
      v-model="form.password"
      label="密码"
      type="password"
      placeholder="请输入密码（至少 8 位）"
      autocomplete="current-password"
      prefix-icon="lock"
      show-password-toggle
      :error="errors.password"
    />

    <UiAlert
      v-if="apiError"
      tone="error"
      title="登录失败"
      :description="apiError"
      closable
      @close="apiError = ''"
    />

    <UiButton type="submit" size="lg" full-width :loading="isLoading"> 登录 </UiButton>
  </form>
</template>

<script setup lang="ts">
  import { reactive, ref, shallowRef, toRaw } from 'vue'
  import md5 from 'md5'
  import type { UserLogin } from '@en/common/user'
  import { login } from '@/apis/user'
  import UiAlert from '@/components/ui/UiAlert.vue'
  import UiButton from '@/components/ui/UiButton.vue'
  import UiInput from '@/components/ui/UiInput.vue'
  import { useLogin } from '@/hooks/useLogin'
  import { useUserStore } from '@/stores/user'

  const { hide } = useLogin()
  const userStore = useUserStore()

  const form = ref<UserLogin>({
    phone: '',
    password: '',
  })
  const errors = reactive<Record<string, string>>({})
  const apiError = shallowRef('')
  const isLoading = shallowRef(false)

  const validate = () => {
    errors.phone = ''
    errors.password = ''
    if (!/^1[3-9]\d{9}$/.test(form.value.phone)) errors.phone = '请输入正确的手机号'
    if (form.value.password.length < 8) errors.password = '密码长度至少为 8 位'
    return !errors.phone && !errors.password
  }

  const handleLogin = async () => {
    if (!validate()) return
    isLoading.value = true
    apiError.value = ''
    try {
      const response = await login({
        ...toRaw(form.value),
        password: md5(form.value.password),
      })
      if (response.code === 200) {
        userStore.setUser(response.data)
        hide()
      } else {
        apiError.value = response.message
      }
    } catch {
      apiError.value = '网络异常，请稍后重试'
    } finally {
      isLoading.value = false
    }
  }
</script>

<style scoped>
  .auth-form {
    display: grid;
    gap: 15px;
  }
</style>
