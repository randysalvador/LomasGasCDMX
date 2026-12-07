import { useEffect, useState } from 'react'

const KEY = 'lomasgas-theme' // 'auto' | 'light' | 'dark'

export function useTheme() {
  const [mode, setMode] = useState(() => localStorage.getItem(KEY) || 'auto')

  useEffect(() => {
    const root = document.documentElement
    const mq = window.matchMedia('(prefers-color-scheme: dark)')
    const apply = () => {
      const dark = mode === 'dark' || (mode === 'auto' && mq.matches)
      root.dataset.theme = dark ? 'dark' : 'light'
    }
    apply()
    localStorage.setItem(KEY, mode)
    mq.addEventListener('change', apply)
    return () => mq.removeEventListener('change', apply)
  }, [mode])

  return [mode, setMode]
}
