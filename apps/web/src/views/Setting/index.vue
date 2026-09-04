<template>
  <main class="rw-page">
    <div class="rw-container">
      <UiPageHeader
        eyebrow="Account Settings"
        title="设置"
        description="在这里修改你的个人信息、学习偏好和提醒设置"
      >
        <template #actions>
          <UiButton variant="outline" @click="reset">重置</UiButton>
          <UiButton :loading="isSaving" @click="onSave">保存</UiButton>
        </template>
      </UiPageHeader>

      <UiAlert
        v-if="notice"
        :tone="notice.tone"
        :title="notice.title"
        :description="notice.description"
        closable
        class="settings-notice"
        @close="notice = null"
      />

      <div class="settings-layout">
        <div class="settings-side">
          <AccountSection
            v-model:form="form"
            :avatar-url="avatarUrl"
            :is-uploading="isUploading"
            :errors="formErrors"
            @avatar-select="handleAvatarSelect"
          />
          <NotificationSection v-model:form="form" />
        </div>

        <div class="settings-main">
          <LearningPreferences v-model:form="form" :errors="formErrors" />
          <DangerZone :is-clearing="isClearing" @logout="logoutHandle" />
        </div>
      </div>
    </div>
  </main>
</template>

<script setup lang="ts">
  import { computed, onMounted, reactive, shallowRef } from 'vue'
  import { useAvatar } from '@/hooks/useAvatar'
  import { useLogin } from '@/hooks/useLogin'
  import { useUserStore } from '@/stores/user'
  import { updateUser, uploadAvatar } from '@/apis/user'
  import UiAlert from '@/components/ui/UiAlert.vue'
  import UiButton from '@/components/ui/UiButton.vue'
  import UiPageHeader from '@/components/ui/UiPageHeader.vue'
  import AccountSection from './components/AccountSection.vue'
  import DangerZone from './components/DangerZone.vue'
  import LearningPreferences from './components/LearningPreferences.vue'
  import NotificationSection from './components/NotificationSection.vue'

  type SettingsForm = {
    name: string
    email: string
    address: string
    bio: string
    isTimingTask: boolean
    timingTaskTime: string
    avatar: string
  }

  type Notice = {
    tone: 'success' | 'error' | 'warning' | 'info'
    title: string
    description?: string
  }

  const userStore = useUserStore()
  const { customAvatar } = useAvatar()
  const { logout } = useLogin()

  const form = reactive<SettingsForm>({
    name: '',
    email: '',
    address: '',
    bio: '',
    isTimingTask: false,
    timingTaskTime: '',
    avatar: '',
  })

  const formErrors = reactive<Record<string, string>>({})
  const previewUrl = shallowRef('')
  const isSaving = shallowRef(false)
  const isUploading = shallowRef(false)
  const isClearing = shallowRef(false)
  const notice = shallowRef<Notice | null>(null)

  const avatarUrl = computed(() => previewUrl.value || customAvatar(form.avatar))

  const init = () => {
    const user = userStore.getUser
    form.name = user?.name ?? ''
    form.email = user?.email ?? ''
    form.address = user?.address ?? ''
    form.bio = user?.bio ?? ''
    form.isTimingTask = user?.isTimingTask ?? false
    form.timingTaskTime = user?.timingTaskTime ?? ''
    form.avatar = user?.avatar ?? ''
    previewUrl.value = customAvatar(form.avatar)
    clearErrors()
  }

  const clearErrors = () => {
    Object.keys(formErrors).forEach(key => delete formErrors[key])
  }

  const validate = () => {
    clearErrors()
    if (!form.name.trim()) formErrors.name = '请输入用户名'
    if (form.email && !/^[a-zA-Z0-9_-]+@[a-zA-Z0-9_-]+(\.[a-zA-Z0-9_-]+)+$/.test(form.email)) {
      formErrors.email = '请输入正确的邮箱'
    }
    if (form.bio.length > 120) formErrors.bio = '签名不能超过 120 个字符'
    if (form.isTimingTask && !form.timingTaskTime) {
      formErrors.timingTaskTime = '请选择定时任务时间'
    }
    return Object.values(formErrors).length === 0
  }

  const handleAvatarSelect = async (file: File) => {
    isUploading.value = true
    notice.value = null
    try {
      const formData = new FormData()
      formData.append('file', file)
      const response = await uploadAvatar(formData)
      if (response.success && response.data) {
        form.avatar = response.data.databaseUrl
        previewUrl.value = response.data.previewUrl
        notice.value = {
          tone: 'success',
          title: '头像更新成功',
          description: '保存设置后生效',
        }
      } else {
        notice.value = {
          tone: 'error',
          title: '头像上传失败',
          description: response.message,
        }
      }
    } catch {
      notice.value = {
        tone: 'error',
        title: '头像上传失败',
        description: '网络异常，请稍后重试',
      }
    } finally {
      isUploading.value = false
    }
  }

  const onSave = async () => {
    if (!validate()) {
      notice.value = {
        tone: 'error',
        title: '请检查表单',
        description: '部分字段填写不正确，请修正后重试',
      }
      return
    }

    isSaving.value = true
    notice.value = null
    try {
      const response = await updateUser(form)
      if (response.success && response.data) {
        userStore.updateUser(response.data)
        notice.value = {
          tone: 'success',
          title: '设置已保存',
          description: response.message || '个人资料已更新',
        }
      } else {
        notice.value = {
          tone: 'error',
          title: '保存失败',
          description: response.message,
        }
      }
    } catch {
      notice.value = {
        tone: 'error',
        title: '保存失败',
        description: '网络异常，请稍后重试',
      }
    } finally {
      isSaving.value = false
    }
  }

  const reset = () => {
    init()
    notice.value = null
  }

  const logoutHandle = () => {
    if (!window.confirm('确定退出登录吗？')) return
    isClearing.value = true
    logout()
    isClearing.value = false
  }

  onMounted(init)
</script>

<style scoped>
  .settings-notice {
    margin-bottom: 18px;
  }

  .settings-layout {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 1.2fr);
    align-items: start;
    gap: 20px;
  }

  .settings-side,
  .settings-main {
    display: grid;
    gap: 20px;
  }

  @media (max-width: 900px) {
    .settings-layout {
      grid-template-columns: minmax(0, 1fr);
    }
  }
</style>
