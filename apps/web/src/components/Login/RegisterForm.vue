<template>
  <form class="auth-form" @submit.prevent="handleRegister">
    <UiInput
      v-model="form.name"
      label="用户名"
      placeholder="请输入用户名"
      autocomplete="username"
      prefix-icon="user"
      :error="errors.name"
    />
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
      v-model="form.email"
      label="邮箱（选填）"
      type="email"
      placeholder="请输入邮箱"
      autocomplete="email"
      prefix-icon="mail"
      :error="errors.email"
    />
    <UiInput
      v-model="form.password"
      label="密码"
      type="password"
      placeholder="请输入密码（至少 8 位）"
      autocomplete="new-password"
      prefix-icon="lock"
      show-password-toggle
      :error="errors.password"
    />

    <UiAlert
      v-if="apiError"
      tone="error"
      title="注册失败"
      :description="apiError"
      closable
      @close="apiError = ''"
    />

    <UiButton type="submit" size="lg" full-width :loading="isLoading"> 注册 </UiButton>
  </form>
</template>

<script setup lang="ts">
  import { reactive, ref, shallowRef, toRaw } from 'vue'
  import md5 from 'md5'
  import type { UserRegister } from '@en/common/user'
  import { register } from '@/apis/user'
  import UiAlert from '@/components/ui/UiAlert.vue'
  import UiButton from '@/components/ui/UiButton.vue'
  import UiInput from '@/components/ui/UiInput.vue'
  import { useLogin } from '@/hooks/useLogin'
  import { useUserStore } from '@/stores/user'

  const { hide } = useLogin()
  const userStore = useUserStore()

  const form = ref<{
    name: string
    phone: string
    email: string
    password: string
  }>({
    name: '',
    phone: '',
    email: '',
    password: '',
  })
  const errors = reactive<Record<string, string>>({})
  const apiError = shallowRef('')
  const isLoading = shallowRef(false)

  const validate = () => {
    errors.name = ''
    errors.phone = ''
    errors.email = ''
    errors.password = ''

    if (form.value.name.trim().length < 2 || form.value.name.trim().length > 10) {
      errors.name = '用户名长度为 2-10 位'
    }
    if (!/^1[3-9]\d{9}$/.test(form.value.phone)) errors.phone = '请输入正确的手机号'
    if (
      form.value.email &&
      !/^[a-zA-Z0-9_-]+@[a-zA-Z0-9_-]+(\.[a-zA-Z0-9_-]+)+$/.test(form.value.email)
    ) {
      errors.email = '请输入正确的邮箱'
    }
    if (form.value.password.length < 8 || form.value.password.length > 32) {
      errors.password = '密码长度为 8-32 位'
    }
    return !errors.name && !errors.phone && !errors.email && !errors.password
  }

  const handleRegister = async () => {
    if (!validate()) return
    isLoading.value = true
    apiError.value = ''
    try {
      const response = await register({
        ...toRaw(form.value),
        password: md5(form.value.password),
      } satisfies UserRegister)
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
