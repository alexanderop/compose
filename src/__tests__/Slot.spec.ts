import { flushPromises, mount } from '@vue/test-utils'
import { defineComponent, h } from 'vue'
import { describe, expect, it, vi } from 'vitest'

import Slot from '@/components/dialog/Slot'

describe('Slot', () => {
  it('clones the child VNode and merges parent attrs onto it', () => {
    const Host = defineComponent({
      setup() {
        return () =>
          h(
            Slot,
            { 'data-injected': '', 'aria-hidden': 'true' },
            () => h('a', { href: '/x', class: 'consumer' }, 'Click'),
          )
      },
    })

    const wrapper = mount(Host)
    const el = wrapper.element as HTMLAnchorElement

    expect(el.tagName).toBe('A')
    expect(el.getAttribute('href')).toBe('/x')
    expect(el.getAttribute('data-injected')).toBe('')
    expect(el.getAttribute('aria-hidden')).toBe('true')
    expect(el.classList.contains('consumer')).toBe(true)
  })

  it('chains parent and child click handlers', async () => {
    const parent = vi.fn<(e: Event) => void>()
    const child = vi.fn<(e: Event) => void>()

    const Host = defineComponent({
      setup() {
        return () => h(Slot, { onClick: parent }, () => h('button', { onClick: child }, 'go'))
      },
    })

    const wrapper = mount(Host)
    await wrapper.get('button').trigger('click')
    await flushPromises()

    expect(parent).toHaveBeenCalledTimes(1)
    expect(child).toHaveBeenCalledTimes(1)
  })

  it('merges class lists from parent and child', () => {
    const Host = defineComponent({
      setup() {
        return () =>
          h(Slot, { class: 'from-parent' }, () =>
            h('span', { class: 'from-child' }, 'x'),
          )
      },
    })

    const wrapper = mount(Host)
    const el = wrapper.element as HTMLElement
    expect(el.classList.contains('from-parent')).toBe(true)
    expect(el.classList.contains('from-child')).toBe(true)
  })
})
