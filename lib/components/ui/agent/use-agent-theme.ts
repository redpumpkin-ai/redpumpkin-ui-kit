import { useEffect, useRef, useState } from 'react'

export function useAgentTheme<T extends HTMLElement>() {
  const ref = useRef<T>(null)
  const [theme, setTheme] = useState<'light' | 'dark'>('light')

  useEffect(() => {
    const element = ref.current
    if (!element) return
    const syncTheme = () =>
      setTheme(element.closest('.dark') ? 'dark' : 'light')
    syncTheme()
    const observer = new MutationObserver(syncTheme)
    for (let node = element.parentElement; node; node = node.parentElement) {
      observer.observe(node, { attributes: true, attributeFilter: ['class'] })
    }
    return () => observer.disconnect()
  }, [])

  return { ref, theme }
}
