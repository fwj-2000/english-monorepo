<template>
  <svg
    :width="size"
    :height="size"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="1.8"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
  >
    <template v-if="name === 'moon'">
      <path d="M20.5 14.2A8.5 8.5 0 0 1 9.8 3.5 8.5 8.5 0 1 0 20.5 14.2z" />
    </template>
    <template v-else-if="name === 'sun'">
      <circle cx="12" cy="12" r="3.5" />
      <path
        d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.2 5.2l1.4 1.4M17.4 17.4l1.4 1.4M18.8 5.2l-1.4 1.4M6.6 17.4l-1.4 1.4"
      />
    </template>
    <template v-else-if="name === 'menu'">
      <path d="M3 7h18M3 12h18M3 17h18" />
    </template>
    <template v-else-if="name === 'close'">
      <path d="m5 5 14 14M19 5 5 19" />
    </template>
    <template v-else-if="name === 'check'">
      <path d="m5 12 4 4 10-10" />
    </template>
    <template v-else-if="name === 'check-circle'">
      <circle cx="12" cy="12" r="9" />
      <path d="m8 12 2.6 2.6L16 9" />
    </template>
    <template v-else-if="name === 'info'">
      <circle cx="12" cy="12" r="9" />
      <path d="M12 11v5M12 8h.01" />
    </template>
    <template v-else-if="name === 'warning'">
      <path d="M12 3 2.8 20h18.4L12 3zM12 9v5M12 17h.01" />
    </template>
    <template v-else-if="name === 'loading'">
      <circle cx="12" cy="12" r="8" />
      <path d="M12 4a8 8 0 0 1 8 8" />
    </template>
    <template v-else-if="name === 'search'">
      <circle cx="11" cy="11" r="6" />
      <path d="m16 16 4 4" />
    </template>
    <template v-else-if="name === 'volume'">
      <path d="M4 10v4h4l5 4V6l-5 4H4z" />
      <path d="M16 9a5 5 0 0 1 0 6M18.5 6.5a8.5 8.5 0 0 1 0 11" />
    </template>
    <template v-else-if="name === 'filter'">
      <path d="M4 5h16l-6 7v6l-4 2v-8L4 5z" />
    </template>
    <template v-else-if="name === 'chevron-left'">
      <path d="m14 6-6 6 6 6" />
    </template>
    <template v-else-if="name === 'chevron-right'">
      <path d="m10 6 6 6-6 6" />
    </template>
    <template v-else-if="name === 'chevron-down'">
      <path d="m6 9 6 6 6-6" />
    </template>
    <template v-else-if="name === 'arrow-left'">
      <path d="M19 12H5M10 7l-5 5 5 5" />
    </template>
    <template v-else-if="name === 'arrow-right'">
      <path d="M5 12h14M14 7l5 5-5 5" />
    </template>
    <template v-else-if="name === 'user'">
      <circle cx="12" cy="8" r="3.5" />
      <path d="M5 20a7 7 0 0 1 14 0" />
    </template>
    <template v-else-if="name === 'phone'">
      <path
        d="M6 3h4l2 5-3 2a12 12 0 0 0 5 5l2-3 5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 4 5a2 2 0 0 1 2-2z"
      />
    </template>
    <template v-else-if="name === 'mail'">
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m4 7 8 6 8-6" />
    </template>
    <template v-else-if="name === 'lock'">
      <rect x="5" y="10" width="14" height="10" rx="2" />
      <path d="M8 10V7a4 4 0 0 1 8 0v3" />
    </template>
    <template v-else-if="name === 'eye'">
      <path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12z" />
      <circle cx="12" cy="12" r="2.5" />
    </template>
    <template v-else-if="name === 'eye-off'">
      <path
        d="m3 3 18 18M10.5 6.2A10 10 0 0 1 12 6c6.5 0 10 6 10 6a16 16 0 0 1-3.1 3.6M6.1 6.1C3.7 7.9 2 12 2 12s3.5 6 10 6c1.2 0 2.3-.2 3.3-.6"
      />
    </template>
    <template v-else-if="name === 'reading'">
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <path d="M7 9h10M7 13h7" />
    </template>
    <template v-else-if="name === 'timer'">
      <circle cx="12" cy="13" r="8" />
      <path d="M12 9v4l3 2M9 3h6" />
    </template>
    <template v-else-if="name === 'microphone'">
      <path d="M12 3a3 3 0 0 1 3 3v5a3 3 0 0 1-6 0V6a3 3 0 0 1 3-3z" />
      <path d="M6 10a6 6 0 0 0 12 0M12 17v3M8 20h8" />
    </template>
    <template v-else-if="name === 'edit'">
      <path d="M4 20h4l10-10-4-4L4 16zM13 7l4 4" />
    </template>
    <template v-else-if="name === 'bell'">
      <path d="M6 9a6 6 0 0 1 12 0c0 5 2 6 2 6H4s2-1 2-6M10 19h4" />
    </template>
    <template v-else-if="name === 'clock'">
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </template>
    <template v-else-if="name === 'image'">
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <circle cx="8.5" cy="9" r="1.5" />
      <path d="m4 17 5-5 4 4 3-3 4 4" />
    </template>
    <template v-else-if="name === 'trash'">
      <path d="M4 7h16M9 7V4h6v3M7 7l1 13h8l1-13M10 11v5M14 11v5" />
    </template>
    <template v-else-if="name === 'logout'">
      <path d="M10 4H5v16h5M14 8l4 4-4 4M18 12H9" />
    </template>
    <template v-else-if="name === 'save'">
      <path d="M5 4h12l3 3v13H4V4zM8 4v5h8V4M8 20v-6h8v6" />
    </template>
    <template v-else-if="name === 'book'">
      <path d="M4 5a2 2 0 0 1 2-2h14v18H6a2 2 0 0 0-2 2V5zM8 3v18" />
    </template>
    <template v-else-if="name === 'grid'">
      <rect x="3" y="3" width="7" height="7" />
      <rect x="14" y="3" width="7" height="7" />
      <rect x="3" y="14" width="7" height="7" />
      <rect x="14" y="14" width="7" height="7" />
    </template>
    <template v-else-if="name === 'list'">
      <path d="M8 6h13M8 12h13M8 18h13M3 6h1M3 12h1M3 18h1" />
    </template>
    <template v-else-if="name === 'sparkles'">
      <path
        d="m12 3 1.5 4.5L18 9l-4.5 1.5L12 15l-1.5-4.5L6 9l4.5-1.5L12 3zM5 15l.8 2.2L8 18l-2.2.8L5 21l-.8-2.2L2 18l2.2-.8L5 15z"
      />
    </template>
    <template v-else-if="name === 'refresh'">
      <path d="M20 7v5h-5M4 17v-5h5M6.1 8a7 7 0 0 1 11.2-1.6L20 9M4 15l2.7 2.6A7 7 0 0 0 18 16" />
    </template>
    <template v-else-if="name === 'upload'">
      <path d="M12 16V4M7 9l5-5 5 5M4 20h16" />
    </template>
    <template v-else-if="name === 'download'">
      <path d="M12 4v12M7 11l5 5 5-5M4 20h16" />
    </template>
    <template v-else-if="name === 'more'">
      <circle cx="12" cy="5" r="1" />
      <circle cx="12" cy="12" r="1" />
      <circle cx="12" cy="19" r="1" />
    </template>
    <template v-else-if="name === 'star'">
      <path d="m12 3 2.7 5.7 6.3.8-4.6 4.4 1.2 6.1L12 17l-5.6 3 1.2-6.1L3 9.5l6.3-.8L12 3z" />
    </template>
    <template v-else-if="name === 'wechat'">
      <path d="M8 5c-3.3 0-6 2.2-6 5 0 1.6.9 3.1 2.4 4L3.5 16l2.8-1.4c.5.1 1.1.2 1.7.2" />
      <path
        d="M11 11c0-3.3 2.7-6 6-6s6 2.7 6 6-2.7 6-6 6c-.8 0-1.6-.1-2.3-.4L12 18l1-2.4A5.9 5.9 0 0 1 11 11z"
      />
    </template>
    <template v-else-if="name === 'github'">
      <path
        d="M12 3a9 9 0 0 0-2.8 17.5c.4.1.6-.2.6-.4v-1.7c-2.5.5-3-1.2-3-1.2-.4-1-1-1.3-1-1.3-.8-.6.1-.6.1-.6.9.1 1.4 1 1.4 1 .8 1.4 2.1 1 2.6.8.1-.6.3-1 .6-1.2-2-.2-4-.9-4-4.2 0-1 .4-1.7 1-2.3-.1-.2-.4-1.1.1-2.3 0 0 .8-.3 2.5.9a8.6 8.6 0 0 1 4.5 0c1.7-1.2 2.5-.9 2.5-.9.5 1.2.2 2.1.1 2.3.6.6 1 1.3 1 2.3 0 3.3-2 4-4 4.2.4.3.7.9.7 1.8V20c0 .3.2.5.6.4A9 9 0 0 0 12 3z"
      />
    </template>
    <template v-else-if="name === 'google'">
      <path
        d="M21 12.2c0-.7-.1-1.3-.2-2H12v3.9h5.1a4.7 4.7 0 0 1-2 3.1v2.6h3.2c1.9-1.7 2.7-4.3 2.7-7.6z"
      />
      <path
        d="M12 21c2.7 0 5-.9 6.3-2.4l-3.2-2.6c-.9.6-2 .9-3.1.9-2.4 0-4.4-1.6-5.1-3.8H3.6v2.7A9 9 0 0 0 12 21z"
      />
      <path d="M6.9 13.1A5.4 5.4 0 0 1 6.9 11V8.3H3.6a9 9 0 0 0 0 8.1l3.3-2.7z" />
      <path
        d="M12 6.6c1.5 0 2.8.5 3.8 1.5l2.8-2.8A9 9 0 0 0 3.6 8.3L6.9 11c.7-2.2 2.7-4.4 5.1-4.4z"
      />
    </template>
    <template v-else>
      <path d="m5 12 4 4 10-10" />
    </template>
  </svg>
</template>

<script setup lang="ts">
  withDefaults(
    defineProps<{
      name?: string
      size?: number
    }>(),
    {
      name: 'check',
      size: 20,
    }
  )
</script>
