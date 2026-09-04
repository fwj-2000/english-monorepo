import { readonly, shallowRef } from 'vue'

const THEME_STORAGE_KEY = 'readword-theme'

const readStoredTheme = () => {
  if (typeof localStorage === 'undefined') return false
  return localStorage.getItem(THEME_STORAGE_KEY) === 'dark'
}

const isDark = shallowRef(readStoredTheme())

const applyTheme = () => {
  const theme = isDark.value ? 'dark' : 'light'
  document.documentElement.dataset.theme = theme
  document.documentElement.style.colorScheme = theme

  if (typeof localStorage !== 'undefined') {
    localStorage.setItem(THEME_STORAGE_KEY, theme)
  }
}

applyTheme()

export const useTheme = () => {
  const toggleTheme = () => {
    isDark.value = !isDark.value
    applyTheme()
  }

  return {
    isDark: readonly(isDark),
    toggleTheme,
  }
}
