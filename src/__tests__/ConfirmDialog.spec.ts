import { flushPromises, mount } from '@vue/test-utils'
import { defineComponent, h, ref } from 'vue'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import { ConfirmDialog } from '@/components/dialog'

const trigger = '[data-slot="dialog-trigger"]'
const content = '[data-slot="dialog-content"]'
const confirm = '[data-slot="confirm-dialog-confirm"]'
const close = '[data-slot="dialog-close"]'

function renderConfirmDialog(props: Record<string, unknown> = {}) {
  return mount(ConfirmDialog, {
    props: {
      title: 'Are you sure?',
      description: 'This cannot be undone.',
      ...props,
    },
    slots: {
      trigger: () => h('button', { 'data-test-trigger': '' }, 'Open confirm'),
    },
  })
}

describe('ConfirmDialog', () => {
  beforeEach(() => {
    document.body.innerHTML = ''
    document.body.style.overflow = ''
  })

  afterEach(() => {
    document.body.innerHTML = ''
    document.body.style.overflow = ''
  })

  it('uses as-child to render the consumer trigger element', async () => {
    const wrapper = renderConfirmDialog()
    const triggerEl = wrapper.get('[data-test-trigger]')
    expect(triggerEl.attributes('data-slot')).toBe('dialog-trigger')

    await triggerEl.trigger('click')
    await flushPromises()
    expect(document.querySelector(content)).not.toBeNull()
    wrapper.unmount()
  })

  it('emits confirm and closes when the confirm button is clicked', async () => {
    const wrapper = renderConfirmDialog({ destructive: true, confirmLabel: 'Delete' })
    await wrapper.get(trigger).trigger('click')
    await flushPromises()

    const confirmButton = document.querySelector(confirm) as HTMLButtonElement | null
    expect(confirmButton?.textContent?.trim()).toBe('Delete')

    confirmButton?.click()
    await flushPromises()

    expect(wrapper.emitted('confirm')).toHaveLength(1)
    expect(document.querySelector(content)).toBeNull()
    wrapper.unmount()
  })

  it('does not emit confirm when the cancel button is clicked', async () => {
    const wrapper = renderConfirmDialog()
    await wrapper.get(trigger).trigger('click')
    await flushPromises()

    const cancelButton = document.querySelector(close) as HTMLButtonElement | null
    cancelButton?.click()
    await flushPromises()

    expect(wrapper.emitted('confirm')).toBeUndefined()
    expect(document.querySelector(content)).toBeNull()
    wrapper.unmount()
  })

  it('uses red styling when destructive is true', async () => {
    const wrapper = renderConfirmDialog({ destructive: true })
    await wrapper.get(trigger).trigger('click')
    await flushPromises()

    const confirmButton = document.querySelector(confirm) as HTMLButtonElement | null
    expect(confirmButton?.className).toContain('bg-red-600')
    expect(confirmButton?.className).not.toContain('bg-zinc-900')
    wrapper.unmount()
  })

  it('supports v-model:open as a controlled value', async () => {
    const externalOpen = ref(false)
    const Host = defineComponent({
      setup() {
        return () =>
          h(
            ConfirmDialog,
            {
              title: 'Hi',
              open: externalOpen.value,
              'onUpdate:open': (v: boolean) => (externalOpen.value = v),
            },
            { trigger: () => h('button', 'Open') },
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
})

describe('ConvenienceConfirmDialog (view)', () => {
  let infoSpy: ReturnType<typeof vi.spyOn>

  beforeEach(() => {
    document.body.innerHTML = ''
    document.body.style.overflow = ''
    infoSpy = vi.spyOn(console, 'info').mockImplementation(() => {})
  })

  afterEach(() => {
    document.body.innerHTML = ''
    document.body.style.overflow = ''
    infoSpy.mockRestore()
  })

  it('logs confirmation through the convenience API', async () => {
    const view = await import('@/views/ConvenienceConfirmDialog.vue').then((m) => m.default)
    const wrapper = mount(view)
    await wrapper.get(trigger).trigger('click')
    await flushPromises()

    const confirmButton = document.querySelector(confirm) as HTMLButtonElement | null
    confirmButton?.click()
    await flushPromises()

    expect(infoSpy).toHaveBeenCalledWith('[convenience-delete] confirmed')
    expect(document.querySelector(content)).toBeNull()
    wrapper.unmount()
  })
})
