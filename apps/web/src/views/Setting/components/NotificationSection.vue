<template>
  <UiCard class="settings-card">
    <div class="settings-card-head">
      <div>
        <h2 class="settings-card-title">通知</h2>
        <p class="settings-card-description">确认当前提醒配置</p>
      </div>
      <RwIcon name="bell" :size="20" class="settings-card-icon" />
    </div>

    <div class="notification-status">
      <div>
        <span class="notification-title">每日学习邮件提醒</span>
        <span class="notification-description">
          {{
            form.isTimingTask ? `已开启，提醒时间 ${form.timingTaskTime || '未设置'}` : '当前未开启'
          }}
        </span>
      </div>
      <UiBadge :tone="form.isTimingTask ? 'green' : 'default'">
        {{ form.isTimingTask ? '已开启' : '未开启' }}
      </UiBadge>
    </div>
  </UiCard>
</template>

<script setup lang="ts">
  import RwIcon from '@/components/RwIcon.vue'
  import UiBadge from '@/components/ui/UiBadge.vue'
  import UiCard from '@/components/ui/UiCard.vue'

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

  .settings-card-icon {
    color: var(--rw-info);
  }

  .notification-status {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
    padding: 14px 0 0;
  }

  .notification-title {
    display: block;
    color: var(--rw-ink);
    font-family: var(--font-read-sans);
    font-size: 14px;
    font-weight: 500;
  }

  .notification-description {
    display: block;
    margin-top: 4px;
    color: var(--rw-muted);
    font-family: var(--font-read-sans);
    font-size: 12px;
  }

  @media (max-width: 640px) {
    .notification-status {
      align-items: flex-start;
      flex-direction: column;
    }
  }
</style>
