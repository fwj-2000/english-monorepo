<template>
  <UiCard class="settings-card">
    <div class="settings-card-head">
      <div>
        <h2 class="settings-card-title">危险操作</h2>
        <p class="settings-card-description">退出登录会清除本地登录状态</p>
      </div>
      <RwIcon name="logout" :size="20" class="settings-card-icon" />
    </div>

    <div class="danger-row">
      <div>
        <span class="danger-title">退出登录</span>
        <span class="danger-description">退出后仍可重新登录并同步学习进度</span>
      </div>
      <UiButton variant="danger" :loading="isClearing" @click="emit('logout')">退出</UiButton>
    </div>
  </UiCard>
</template>

<script setup lang="ts">
  import RwIcon from '@/components/RwIcon.vue'
  import UiButton from '@/components/ui/UiButton.vue'
  import UiCard from '@/components/ui/UiCard.vue'

  withDefaults(
    defineProps<{
      isClearing?: boolean
    }>(),
    {
      isClearing: false,
    }
  )

  const emit = defineEmits<{
    logout: []
  }>()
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
    color: var(--rw-danger);
  }

  .danger-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
  }

  .danger-title {
    display: block;
    color: var(--rw-ink);
    font-family: var(--font-read-sans);
    font-size: 14px;
    font-weight: 500;
  }

  .danger-description {
    display: block;
    margin-top: 4px;
    color: var(--rw-muted);
    font-family: var(--font-read-sans);
    font-size: 12px;
  }

  @media (max-width: 640px) {
    .danger-row {
      align-items: flex-start;
      flex-direction: column;
    }
  }
</style>
