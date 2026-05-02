import { describe, it, expect } from 'vitest'

import { mount } from '@vue/test-utils'
import App from '../App.vue'

describe('App', () => {
  it('renders the dialog before/after comparison and the convenience layer', () => {
    const wrapper = mount(App)
    expect(wrapper.text()).toContain('Monolithic (the problem)')
    expect(wrapper.text()).toContain('Compound (the solution)')
    expect(wrapper.text()).toContain('Confirm destructive action (monolithic)')
    expect(wrapper.text()).toContain('Confirm destructive action (compound)')
    expect(wrapper.text()).toContain('Edit profile form (monolithic)')
    expect(wrapper.text()).toContain('Edit profile form (compound)')
    expect(wrapper.text()).toContain('Convenience layer')
    expect(wrapper.text()).toContain('Primitives, manually composed')
    expect(wrapper.text()).toContain('Convenience component (same UX)')
    expect(wrapper.text()).toContain('Showcase')
    expect(wrapper.text()).toContain('Sign-out confirm')
    expect(wrapper.text()).toContain('Settings menu trigger')
    expect(wrapper.text()).toContain('Share dialog')
  })
})
