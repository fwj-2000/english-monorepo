<template>
  <div class="auth-providers">
    <div class="auth-provider-divider">
      <span>或使用第三方账号</span>
    </div>
    <div class="auth-provider-buttons">
      <UiButton
        v-for="provider in providers"
        :key="provider.name"
        variant="outline"
        full-width
        @click="emit('select', provider.name)"
      >
        <RwIcon :name="provider.icon" :size="16" />
        {{ provider.label }}
      </UiButton>
    </div>
  </div>
</template>

<script setup lang="ts">
  import RwIcon from '@/components/RwIcon.vue'
  import UiButton from '@/components/ui/UiButton.vue'

  type ProviderName = 'wechat' | 'github' | 'google'
  type Provider = { name: ProviderName; label: string; icon: string }

  const providers: Provider[] = [
    { name: 'wechat', label: '微信', icon: 'wechat' },
    { name: 'github', label: 'GitHub', icon: 'github' },
    { name: 'google', label: 'Google', icon: 'google' },
  ]

  const emit = defineEmits<{
    select: [provider: ProviderName]
  }>()
</script>

<style scoped>
  .auth-providers {
    margin-top: 20px;
  }

  .auth-provider-divider {
    display: flex;
    align-items: center;
    gap: 12px;
    margin-bottom: 14px;
    color: var(--rw-muted);
    font-family: var(--font-read-sans);
    font-size: 12px;
  }

  .auth-provider-divider::before,
  .auth-provider-divider::after {
    content: '';
    height: 1px;
    flex: 1;
    background: var(--rw-border);
  }

  .auth-provider-buttons {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 8px;
  }
</style>
