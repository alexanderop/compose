import { mount } from '@vue/test-utils'
import { defineComponent } from 'vue'
import { describe, expect, it, vi } from 'vitest'

import { useDialog } from '@/composables/useDialog'

describe('useDialog', () => {
  it('throws when called outside a <Dialog> provider', () => {
    const Naked = defineComponent({
      setup() {
        useDialog()
        return () => null
      },
    })

    const warnSpy = vi.spyOn(console, 'warn').mockImplementation(() => {})
    const errSpy = vi.spyOn(console, 'error').mockImplementation(() => {})
    expect(() => mount(Naked)).toThrow(/useDialog must be used inside <Dialog>/)
    warnSpy.mockRestore()
    errSpy.mockRestore()
  })
})
