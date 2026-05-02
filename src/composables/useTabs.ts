import { createInjectionState } from '@vueuse/core'
import { computed, shallowRef, useId } from 'vue'

const [provideTabsState, useTabsState] = createInjectionState((initial: string) => {
  const active = shallowRef(initial)
  const order = shallowRef<string[]>([])
  const baseId = useId() ?? 'tabs'

  function setActive(value: string) {
    active.value = value
  }

  function register(value: string) {
    if (!order.value.includes(value)) order.value = [...order.value, value]
  }

  function unregister(value: string) {
    order.value = order.value.filter((v) => v !== value)
  }

  function focusSibling(current: string, delta: 1 | -1) {
    const list = order.value
    const i = list.indexOf(current)
    if (i === -1) return
    const next = list[(i + delta + list.length) % list.length]!
    setActive(next)
    document.getElementById(`${baseId}-tab-${next}`)?.focus()
  }

  const tabId = (value: string) => `${baseId}-tab-${value}`
  const panelId = (value: string) => `${baseId}-panel-${value}`
  const isActive = (value: string) => computed(() => active.value === value)

  return { active, setActive, register, unregister, focusSibling, tabId, panelId, isActive }
})

export { provideTabsState }

export function useTabs() {
  const ctx = useTabsState()
  if (!ctx) throw new Error('useTabs must be used inside <Tabs>')
  return ctx
}
