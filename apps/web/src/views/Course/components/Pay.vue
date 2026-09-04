<template>
  <UiModal v-model="modelValue" title="确认支付" description="请核对课程信息后完成支付">
    <UiAlert
      v-if="notice"
      :tone="notice.tone"
      :title="notice.title"
      :description="notice.description"
      closable
      class="pay-notice"
      @close="notice = null"
    />

    <template v-if="course">
      <div class="pay-course">
        <img :src="imageSrc(course.url)" :alt="course.name" />
        <div class="pay-course-info">
          <strong>{{ course.name }}</strong>
          <span>讲师 {{ course.teacher }}</span>
        </div>
      </div>

      <div class="pay-amount">
        <span>支付金额</span>
        <strong>¥{{ course.price }}</strong>
      </div>

      <div v-if="remainingSeconds > 0" class="pay-countdown" role="status">
        <RwIcon name="clock" :size="16" />
        <span>支付剩余时间</span>
        <strong>{{ formatTime }}</strong>
      </div>

      <div class="pay-actions">
        <UiButton variant="outline" full-width @click="close">取消</UiButton>
        <UiButton :loading="isPay" full-width @click="onConfirm">
          {{ isPay ? '支付中...' : '确认支付' }}
        </UiButton>
      </div>
    </template>

    <UiEmpty v-else icon="warning" title="暂无课程信息" description="请返回课程列表重新选择">
      <UiButton variant="outline" @click="close">返回</UiButton>
    </UiEmpty>
  </UiModal>
</template>

<script setup lang="ts">
  import { computed, onMounted, onUnmounted, shallowRef } from 'vue'
  import type { Course } from '@en/common/course'
  import type { CreatePayDto } from '@en/common/pay'
  import { uploadUrl } from '@/apis'
  import { createPay } from '@/apis/pay'
  import RwIcon from '@/components/RwIcon.vue'
  import UiAlert from '@/components/ui/UiAlert.vue'
  import UiButton from '@/components/ui/UiButton.vue'
  import UiEmpty from '@/components/ui/UiEmpty.vue'
  import UiModal from '@/components/ui/UiModal.vue'
  import { useSocket } from '@/hooks/useSocket'

  type Notice = {
    tone: 'success' | 'error'
    title: string
    description?: string
  }

  const modelValue = defineModel<boolean>({ required: true })
  const props = defineProps<{
    course: Course | null
  }>()

  const { getSocket } = useSocket()

  const isPay = shallowRef(false)
  const remainingSeconds = shallowRef(0)
  const notice = shallowRef<Notice | null>(null)
  let timer: ReturnType<typeof setInterval> | null = null

  const imageSrc = (url: string) => uploadUrl + url
  const formatTime = computed(() => {
    const minutes = Math.floor(remainingSeconds.value / 60)
    const seconds = remainingSeconds.value % 60
    return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`
  })

  onMounted(() => {
    const socket = getSocket()
    if (!socket) return
    socket.on('paymentSuccess', () => {
      if (modelValue.value) {
        notice.value = {
          tone: 'success',
          title: '支付成功',
          description: '课程已加入你的学习列表',
        }
        window.setTimeout(() => close(), 700)
      }
    })
  })

  onUnmounted(() => {
    getSocket()?.off('paymentSuccess')
    stopTimer()
  })

  const stopTimer = () => {
    if (timer) {
      clearInterval(timer)
      timer = null
    }
  }

  const startTimer = (milliseconds: number) => {
    stopTimer()
    remainingSeconds.value = Math.ceil(milliseconds / 1000)
    timer = setInterval(() => {
      remainingSeconds.value -= 1
      if (remainingSeconds.value <= 0) {
        stopTimer()
        remainingSeconds.value = 0
        notice.value = {
          tone: 'error',
          title: '支付超时',
          description: '订单已过期，请重新发起支付',
        }
        isPay.value = false
      }
    }, 1000)
  }

  const close = () => {
    modelValue.value = false
    isPay.value = false
    remainingSeconds.value = 0
    notice.value = null
    stopTimer()
  }

  const onConfirm = async () => {
    if (!props.course) return
    const body: CreatePayDto = {
      subject: props.course.name,
      body: props.course.description,
      total_amount: props.course.price,
      courseId: props.course.id,
    }

    try {
      const response = await createPay(body)
      if (response.code === 200) {
        isPay.value = true
        window.open(response.data.payUrl, '_blank')
        startTimer(response.data.timeExpire)
      } else {
        notice.value = {
          tone: 'error',
          title: '支付创建失败',
          description: response.message,
        }
        isPay.value = false
      }
    } catch {
      notice.value = {
        tone: 'error',
        title: '支付创建失败',
        description: '网络异常，请稍后重试',
      }
      isPay.value = false
    }
  }
</script>

<style scoped>
  .pay-notice {
    margin-bottom: 16px;
  }

  .pay-course {
    display: flex;
    align-items: center;
    gap: 14px;
    padding: 12px;
    border: 1px solid var(--rw-border);
    border-radius: var(--rw-radius-md);
    background: var(--rw-paper);
  }

  .pay-course img {
    width: 72px;
    height: 72px;
    border-radius: var(--rw-radius-md);
    object-fit: cover;
  }

  .pay-course-info {
    display: flex;
    flex-direction: column;
    gap: 5px;
    min-width: 0;
  }

  .pay-course-info strong {
    color: var(--rw-ink);
    font-family: var(--font-read-sans);
    font-size: 14px;
  }

  .pay-course-info span {
    color: var(--rw-muted);
    font-family: var(--font-read-sans);
    font-size: 12px;
  }

  .pay-amount {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
    margin-top: 14px;
    padding: 14px 16px;
    border: 1px solid var(--rw-border);
    border-radius: var(--rw-radius-md);
    background: var(--rw-green-light);
    color: var(--rw-green);
    font-family: var(--font-read-sans);
    font-size: 14px;
  }

  .pay-amount strong {
    font-size: 22px;
  }

  .pay-countdown {
    display: flex;
    align-items: center;
    gap: 8px;
    margin-top: 14px;
    color: var(--rw-warning);
    font-family: var(--font-read-sans);
    font-size: 13px;
  }

  .pay-countdown strong {
    margin-left: auto;
    font-variant-numeric: tabular-nums;
  }

  .pay-actions {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 10px;
    margin-top: 22px;
  }
</style>
