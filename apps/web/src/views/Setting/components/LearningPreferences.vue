<template>
  <UiCard class="settings-card">
    <div class="settings-card-head">
      <div>
        <h2 class="settings-card-title">学习偏好</h2>
        <p class="settings-card-description">设置每日学习提醒和定时任务</p>
      </div>
      <RwIcon name="sparkles" :size="20" class="settings-card-icon" />
    </div>

    <div class="preference-row">
      <div>
        <span class="preference-title">每日学习提醒</span>
        <span class="preference-description">开启后，系统会按设定时间发送提醒</span>
      </div>
      <UiSwitch v-model="form.isTimingTask" aria-label="每日学习提醒" />
    </div>

    <div class="preference-row">
      <div>
        <span class="preference-title">提醒时间</span>
        <span class="preference-description">建议选择你每天方便学习的时间</span>
        <p v-if="errors.timingTaskTime" class="preference-error" role="alert">
          {{ errors.timingTaskTime }}
        </p>
      </div>
      <div class="preference-time-group">
        <UiDropdown
          v-model="hour"
          :options="hourOptions"
          class="preference-time-part"
          aria-label="小时"
        />
        <span class="preference-time-sep">:</span>
        <UiDropdown
          v-model="minute"
          :options="minuteOptions"
          class="preference-time-part"
          aria-label="分钟"
        />
      </div>
    </div>
  </UiCard>
</template>

<script setup lang="ts">
  import { computed } from 'vue'
  import RwIcon from '@/components/RwIcon.vue'
  import UiCard from '@/components/ui/UiCard.vue'
  import UiDropdown from '@/components/ui/UiDropdown.vue'
  import UiSwitch from '@/components/ui/UiSwitch.vue'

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

  withDefaults(
    defineProps<{
      errors?: Record<string, string>
    }>(),
    {
      errors: () => ({}),
    }
  )

  const hourOptions = Array.from({ length: 24 }, (_, index) => ({
    value: index,
    label: String(index).padStart(2, '0'),
  }))
  const minuteOptions = [0, 15, 30, 45].map(value => ({
    value,
    label: String(value).padStart(2, '0'),
  }))

  const safeTime = computed(() => form.value.timingTaskTime ?? '')

  const hour = computed({
    get: () => Number(safeTime.value.slice(0, 2) || 0),
    set: (value: number | string) => updateTime(Number(value), minute.value),
  })

  const minute = computed({
    get: () => Number(safeTime.value.slice(3, 5) || 0),
    set: (value: number | string) => updateTime(hour.value, Number(value)),
  })

  const updateTime = (nextHour: number, nextMinute: number) => {
    form.value.timingTaskTime = `${String(nextHour).padStart(2, '0')}:${String(nextMinute).padStart(2, '0')}:00`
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

  .settings-card-icon {
    color: var(--rw-green);
  }

  .preference-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 18px;
    padding: 15px 0;
    border-bottom: 1px solid var(--rw-border);
  }

  .preference-row:last-child {
    border-bottom: 0;
    padding-bottom: 0;
  }

  .preference-title {
    display: block;
    color: var(--rw-ink);
    font-family: var(--font-read-sans);
    font-size: 14px;
    font-weight: 500;
  }

  .preference-description {
    display: block;
    margin-top: 4px;
    color: var(--rw-muted);
    font-family: var(--font-read-sans);
    font-size: 12px;
  }

  .preference-time {
    width: 180px;
  }

  .preference-error {
    margin: 6px 0 0;
    color: var(--rw-danger);
    font-family: var(--font-read-sans);
    font-size: 12px;
  }

  .preference-time-group {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    width: 180px;
  }

  .preference-time-part {
    flex: 1;
  }

  .preference-time-part :deep(.ui-dropdown-trigger) {
    min-height: 40px;
    padding: 0 26px 0 10px;
    font-size: 14px;
  }

  .preference-time-sep {
    color: var(--rw-muted);
    font-family: var(--font-read-sans);
    font-size: 16px;
  }

  @media (max-width: 640px) {
    .preference-row {
      align-items: flex-start;
      flex-direction: column;
    }

    .preference-time,
    .preference-time-group {
      width: 100%;
    }
  }
</style>
