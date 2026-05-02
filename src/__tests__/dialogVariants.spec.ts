import { flushPromises, mount } from '@vue/test-utils'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import ConfirmDeleteDialog from '@/views/ConfirmDeleteDialog.vue'
import ProfileEditDialog from '@/views/ProfileEditDialog.vue'
import SignOutConfirmDialog from '@/views/SignOutConfirmDialog.vue'
import SettingsMenuDialog from '@/views/SettingsMenuDialog.vue'
import ShareDialog from '@/views/ShareDialog.vue'

const trigger = '[data-slot="dialog-trigger"]'
const content = '[data-slot="dialog-content"]'
const close = '[data-slot="dialog-close"]'

describe('dialog variants', () => {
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

  it('ConfirmDeleteDialog confirms and closes', async () => {
    const wrapper = mount(ConfirmDeleteDialog)
    await wrapper.get(trigger).trigger('click')
    await flushPromises()

    const confirmButton = document.querySelector(
      '[data-slot="confirm-delete"]',
    ) as HTMLButtonElement | null
    confirmButton?.click()
    await flushPromises()

    expect(infoSpy).toHaveBeenCalledWith('[delete] confirmed')
    expect(document.querySelector(content)).toBeNull()
    wrapper.unmount()
  })

  it('ConfirmDeleteDialog cancels without firing the confirm handler', async () => {
    const wrapper = mount(ConfirmDeleteDialog)
    await wrapper.get(trigger).trigger('click')
    await flushPromises()

    const cancelButton = document.querySelector(close) as HTMLButtonElement | null
    cancelButton?.click()
    await flushPromises()

    expect(infoSpy).not.toHaveBeenCalledWith('[delete] confirmed')
    expect(document.querySelector(content)).toBeNull()
    wrapper.unmount()
  })

  it('ProfileEditDialog saves the form values and closes', async () => {
    const wrapper = mount(ProfileEditDialog)
    await wrapper.get(trigger).trigger('click')
    await flushPromises()

    const nameInput = document.querySelector('[data-slot="profile-name"]') as HTMLInputElement | null
    const bioInput = document.querySelector('[data-slot="profile-bio"]') as HTMLTextAreaElement | null
    if (nameInput) {
      nameInput.value = 'Sam'
      nameInput.dispatchEvent(new Event('input'))
    }
    if (bioInput) {
      bioInput.value = 'Updated bio'
      bioInput.dispatchEvent(new Event('input'))
    }
    await flushPromises()

    const saveButton = document.querySelector(
      '[data-slot="profile-save"]',
    ) as HTMLButtonElement | null
    saveButton?.click()
    await flushPromises()

    expect(infoSpy).toHaveBeenCalledWith('[profile] save', {
      name: 'Sam',
      bio: 'Updated bio',
    })
    expect(document.querySelector(content)).toBeNull()
    wrapper.unmount()
  })

  it('SignOutConfirmDialog confirms via the convenience layer', async () => {
    const wrapper = mount(SignOutConfirmDialog)
    await wrapper.get(trigger).trigger('click')
    await flushPromises()

    const confirmButton = document.querySelector(
      '[data-slot="confirm-dialog-confirm"]',
    ) as HTMLButtonElement | null
    confirmButton?.click()
    await flushPromises()

    expect(infoSpy).toHaveBeenCalledWith('[sign-out] confirmed')
    expect(document.querySelector(content)).toBeNull()
    wrapper.unmount()
  })

  it('SettingsMenuDialog renders an as-child trigger with data-state and saves on click', async () => {
    const wrapper = mount(SettingsMenuDialog)
    const triggerEl = wrapper.get(trigger)

    expect(triggerEl.element.tagName).toBe('BUTTON')
    expect(triggerEl.attributes('data-state')).toBe('closed')
    expect(triggerEl.classes()).toContain('group')

    await triggerEl.trigger('click')
    await flushPromises()
    expect(wrapper.get(trigger).attributes('data-state')).toBe('open')

    const saveButton = document.querySelector(
      '[data-slot="settings-save"]',
    ) as HTMLButtonElement | null
    saveButton?.click()
    await flushPromises()

    expect(infoSpy).toHaveBeenCalledWith('[settings] save', {
      productUpdates: true,
      weeklyDigest: false,
      mentions: true,
    })
    expect(document.querySelector(content)).toBeNull()
    wrapper.unmount()
  })

  it('ShareDialog widens content via cn() and closes via the as-child icon button', async () => {
    const wrapper = mount(ShareDialog)
    await wrapper.get(trigger).trigger('click')
    await flushPromises()

    const contentEl = document.querySelector(content) as HTMLElement | null
    expect(contentEl?.className).toContain('max-w-2xl')
    expect(contentEl?.className).not.toContain('max-w-md')

    const closeIcon = document.querySelector('.share-close-icon') as HTMLButtonElement | null
    expect(closeIcon?.tagName).toBe('BUTTON')
    expect(closeIcon?.getAttribute('aria-label')).toBe('Close')
    // The primitive's data-slot wins on attribute collisions — that's intentional,
    // it lets you query primitives uniformly across consumers.
    expect(closeIcon?.getAttribute('data-slot')).toBe('dialog-close')

    closeIcon?.click()
    await flushPromises()
    expect(document.querySelector(content)).toBeNull()
    wrapper.unmount()
  })
})
