import { flushPromises, mount } from '@vue/test-utils'
import { defineComponent, h, nextTick, ref } from 'vue'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'

import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/dialog'

const trigger = '[data-slot="dialog-trigger"]'
const overlay = '[data-slot="dialog-overlay"]'
const content = '[data-slot="dialog-content"]'
const close = '[data-slot="dialog-close"]'

function defaultSlot() {
  return h('div', [
    h(DialogTrigger, () => 'Open'),
    h(DialogContent, () => [
      h(DialogHeader, () => [
        h(DialogTitle, () => 'Title here'),
        h(DialogDescription, () => 'Description here'),
      ]),
      h(DialogFooter, () => [h(DialogClose, () => 'Cancel')]),
    ]),
  ])
}

describe('Dialog', () => {
  beforeEach(() => {
    document.body.innerHTML = ''
    document.body.style.overflow = ''
  })

  afterEach(() => {
    document.body.innerHTML = ''
    document.body.style.overflow = ''
  })

  it('opens content when the trigger is clicked', async () => {
    const wrapper = mount(Dialog, { slots: { default: defaultSlot } })
    expect(document.querySelector(content)).toBeNull()

    await wrapper.get(trigger).trigger('click')
    await flushPromises()

    const dialog = document.querySelector(content)
    expect(dialog).not.toBeNull()
    expect(dialog?.getAttribute('role')).toBe('dialog')
    expect(dialog?.getAttribute('aria-modal')).toBe('true')
    wrapper.unmount()
  })

  it('wires aria-labelledby and aria-describedby to the title and description ids', async () => {
    const wrapper = mount(Dialog, { slots: { default: defaultSlot } })
    await wrapper.get(trigger).trigger('click')
    await flushPromises()

    const dialog = document.querySelector(content)
    const labelledBy = dialog?.getAttribute('aria-labelledby')
    const describedBy = dialog?.getAttribute('aria-describedby')

    expect(labelledBy).toBeTruthy()
    expect(describedBy).toBeTruthy()
    expect(document.getElementById(labelledBy!)?.textContent).toBe('Title here')
    expect(document.getElementById(describedBy!)?.textContent).toBe('Description here')
    wrapper.unmount()
  })

  it('closes when DialogClose is clicked', async () => {
    const wrapper = mount(Dialog, { slots: { default: defaultSlot } })
    await wrapper.get(trigger).trigger('click')
    await flushPromises()
    expect(document.querySelector(content)).not.toBeNull()

    const closeButton = document.querySelector(close) as HTMLButtonElement | null
    closeButton?.click()
    await flushPromises()

    expect(document.querySelector(content)).toBeNull()
    wrapper.unmount()
  })

  it('closes when the overlay is clicked', async () => {
    const wrapper = mount(Dialog, { slots: { default: defaultSlot } })
    await wrapper.get(trigger).trigger('click')
    await flushPromises()

    const overlayEl = document.querySelector(overlay) as HTMLElement | null
    overlayEl?.click()
    await flushPromises()

    expect(document.querySelector(content)).toBeNull()
    wrapper.unmount()
  })

  it('closes on Escape', async () => {
    const wrapper = mount(Dialog, { slots: { default: defaultSlot } })
    await wrapper.get(trigger).trigger('click')
    await flushPromises()

    window.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }))
    await flushPromises()

    expect(document.querySelector(content)).toBeNull()
    wrapper.unmount()
  })

  it('locks body scroll while open and restores it on close', async () => {
    const wrapper = mount(Dialog, { slots: { default: defaultSlot } })
    await wrapper.get(trigger).trigger('click')
    await flushPromises()
    expect(document.body.style.overflow).toBe('hidden')

    window.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }))
    await flushPromises()
    expect(document.body.style.overflow).toBe('')
    wrapper.unmount()
  })

  it('returns focus to the trigger when closed', async () => {
    const wrapper = mount(Dialog, { slots: { default: defaultSlot }, attachTo: document.body })
    const triggerEl = wrapper.get(trigger).element as HTMLButtonElement
    triggerEl.focus()
    expect(document.activeElement).toBe(triggerEl)

    await wrapper.get(trigger).trigger('click')
    await flushPromises()
    await nextTick()

    const closeButton = document.querySelector(close) as HTMLButtonElement | null
    closeButton?.click()
    await flushPromises()

    expect(document.activeElement).toBe(triggerEl)
    wrapper.unmount()
  })

  it('supports v-model:open as a controlled value', async () => {
    const externalOpen = ref(false)
    const Host = defineComponent({
      setup() {
        return () =>
          h(
            Dialog,
            {
              open: externalOpen.value,
              'onUpdate:open': (value: boolean) => (externalOpen.value = value),
            },
            {
              default: () => [
                h(DialogTrigger, () => 'Open'),
                h(DialogContent, () => [
                  h(DialogTitle, () => 'Title'),
                  h(DialogDescription, () => 'Description'),
                ]),
              ],
            },
          )
      },
    })

    const wrapper = mount(Host)
    expect(document.querySelector(content)).toBeNull()

    externalOpen.value = true
    await flushPromises()
    expect(document.querySelector(content)).not.toBeNull()

    externalOpen.value = false
    await flushPromises()
    expect(document.querySelector(content)).toBeNull()
    wrapper.unmount()
  })

  it('exposes data-state="open"/"closed" on the trigger and content', async () => {
    const wrapper = mount(Dialog, { slots: { default: defaultSlot } })
    const triggerEl = wrapper.get(trigger)

    expect(triggerEl.attributes('data-state')).toBe('closed')

    await triggerEl.trigger('click')
    await flushPromises()

    expect(wrapper.get(trigger).attributes('data-state')).toBe('open')
    expect(document.querySelector(content)?.getAttribute('data-state')).toBe('open')
    expect(document.querySelector(overlay)?.getAttribute('data-state')).toBe('open')

    window.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }))
    await flushPromises()
    expect(wrapper.get(trigger).attributes('data-state')).toBe('closed')
    wrapper.unmount()
  })

  it('renders the consumer element when DialogTrigger is given as-child', async () => {
    const wrapper = mount(Dialog, {
      slots: {
        default: () =>
          h('div', [
            h(DialogTrigger, { asChild: true }, () =>
              h('a', { href: '/profile', 'data-test-link': '' }, 'Open profile'),
            ),
            h(DialogContent, () => [
              h(DialogTitle, () => 'Title'),
              h(DialogDescription, () => 'Description'),
            ]),
          ]),
      },
    })

    const link = wrapper.get('[data-test-link]')
    expect(link.element.tagName).toBe('A')
    expect(link.attributes('data-slot')).toBe('dialog-trigger')
    expect(link.attributes('aria-expanded')).toBe('false')

    await link.trigger('click')
    await flushPromises()
    expect(document.querySelector(content)).not.toBeNull()
    expect(wrapper.get('[data-test-link]').attributes('aria-expanded')).toBe('true')
    wrapper.unmount()
  })

  it('renders the consumer element when DialogClose is given as-child', async () => {
    const wrapper = mount(Dialog, {
      props: { open: true },
      slots: {
        default: () =>
          h('div', [
            h(DialogContent, () => [
              h(DialogTitle, () => 'Title'),
              h(DialogDescription, () => 'Description'),
              h(DialogClose, { asChild: true }, () =>
                h('a', { href: '#', 'data-test-close-link': '' }, 'Done'),
              ),
            ]),
          ]),
      },
    })
    await flushPromises()

    const closeLink = document.querySelector(
      '[data-test-close-link]',
    ) as HTMLAnchorElement | null
    expect(closeLink?.tagName).toBe('A')
    expect(closeLink?.getAttribute('data-slot')).toBe('dialog-close')

    closeLink?.click()
    await flushPromises()

    expect(document.querySelector(content)).toBeNull()
    wrapper.unmount()
  })

  it('lets a Trigger and Content live in disjoint subtrees and still share state', async () => {
    const wrapper = mount(Dialog, {
      slots: {
        default: () =>
          h('div', [
            h('section', { class: 'frame-A' }, [h(DialogTrigger, () => 'Open')]),
            h('section', { class: 'frame-B' }, [
              h(DialogContent, () => [
                h(DialogTitle, () => 'Title'),
                h(DialogDescription, () => 'Description'),
                h(DialogClose, () => 'Cancel'),
              ]),
            ]),
          ]),
      },
    })

    const triggerEl = wrapper.get(`.frame-A ${trigger}`)
    expect(triggerEl.element.closest('.frame-B')).toBeNull()

    await triggerEl.trigger('click')
    await flushPromises()
    expect(document.querySelector(content)).not.toBeNull()
    wrapper.unmount()
  })
})
