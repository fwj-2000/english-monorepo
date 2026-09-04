<template>
  <UiCard class="settings-card">
    <div class="settings-card-head">
      <div>
        <h2 class="settings-card-title">账号</h2>
        <p class="settings-card-description">管理头像、用户名、邮箱和个人资料</p>
      </div>
      <UiBadge tone="green">已登录</UiBadge>
    </div>

    <div class="account-layout">
      <div class="account-avatar">
        <span class="account-avatar-label">头像</span>
        <img
          class="account-avatar-image"
          :src="avatarUrl"
          alt="当前用户头像"
          referrerpolicy="no-referrer"
        />
        <UiButton variant="outline" :loading="isUploading" @click="openFilePicker">
          <RwIcon name="upload" :size="15" />
          选择头像
        </UiButton>
        <input
          ref="fileInput"
          class="account-avatar-input"
          type="file"
          accept="image/*"
          aria-label="选择头像文件"
          @change="onFileChange"
        />
        <p class="account-avatar-hint">支持 png/jpg/webp，建议小于 2MB</p>
      </div>

      <div class="account-fields">
        <UiInput
          v-model="form.name"
          label="用户名"
          placeholder="请输入用户名"
          :error="errors.name"
        />
        <UiInput
          v-model="form.email"
          label="邮箱"
          type="email"
          placeholder="请输入邮箱"
          :error="errors.email"
        />
        <UiInput v-model="form.address" label="地址" placeholder="请输入地址" />
        <UiTextarea
          v-model="form.bio"
          label="签名"
          placeholder="写点什么介绍一下自己"
          :rows="4"
          :maxlength="120"
          :error="errors.bio"
        />
      </div>
    </div>
  </UiCard>
</template>

<script setup lang="ts">
  import { useTemplateRef } from 'vue'
  import RwIcon from '@/components/RwIcon.vue'
  import UiBadge from '@/components/ui/UiBadge.vue'
  import UiButton from '@/components/ui/UiButton.vue'
  import UiCard from '@/components/ui/UiCard.vue'
  import UiInput from '@/components/ui/UiInput.vue'
  import UiTextarea from '@/components/ui/UiTextarea.vue'

  type SettingsForm = {
    name: string
    email: string
    address: string
    bio: string
    isTimingTask: boolean
    timingTaskTime: string
    avatar: string
  }

  const form = defineModel<SettingsForm>('form', { required: true })
  const props = withDefaults(
    defineProps<{
      avatarUrl: string
      isUploading?: boolean
      errors?: Record<string, string>
    }>(),
    {
      isUploading: false,
      errors: () => ({}),
    }
  )

  const emit = defineEmits<{
    'avatar-select': [file: File]
  }>()

  const fileInput = useTemplateRef<HTMLInputElement>('fileInput')

  const openFilePicker = () => {
    fileInput.value?.click()
  }

  const onFileChange = (event: Event) => {
    const file = (event.target as HTMLInputElement).files?.[0]
    if (file) emit('avatar-select', file)
    ;(event.target as HTMLInputElement).value = ''
  }
</script>

<style scoped>
  .settings-card {
    width: 100%;
  }

  .settings-card-head {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 16px;
    margin-bottom: 20px;
    padding-bottom: 16px;
    border-bottom: 1px solid var(--rw-border);
  }

  .settings-card-title {
    margin: 0;
    color: var(--rw-ink);
    font-family: var(--font-read-serif);
    font-size: 20px;
    font-weight: 600;
  }

  .settings-card-description {
    margin: 5px 0 0;
    color: var(--rw-muted);
    font-family: var(--font-read-sans);
    font-size: 13px;
  }

  .account-layout {
    display: grid;
    grid-template-columns: 170px minmax(0, 1fr);
    gap: 24px;
  }

  .account-avatar {
    display: flex;
    align-items: center;
    flex-direction: column;
    gap: 12px;
  }

  .account-avatar-label {
    align-self: flex-start;
    color: var(--rw-ink);
    font-family: var(--font-read-sans);
    font-size: 13px;
    font-weight: 500;
  }

  .account-avatar-image {
    width: 120px;
    height: 120px;
    border: 1px solid var(--rw-border);
    border-radius: 50%;
    object-fit: cover;
  }

  .account-avatar-input {
    position: absolute;
    width: 1px;
    height: 1px;
    opacity: 0;
    pointer-events: none;
  }

  .account-avatar-hint {
    margin: 0;
    color: var(--rw-muted);
    font-family: var(--font-read-sans);
    font-size: 11px;
    line-height: 1.5;
    text-align: center;
  }

  .account-fields {
    display: grid;
    gap: 16px;
    min-width: 0;
  }

  @media (max-width: 700px) {
    .account-layout {
      grid-template-columns: minmax(0, 1fr);
    }

    .account-avatar {
      align-items: flex-start;
    }

    .account-avatar-image {
      width: 96px;
      height: 96px;
    }
  }
</style>
