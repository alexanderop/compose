import { describe, expect, it } from 'vitest'

import { cn } from '@/lib/utils'

describe('cn', () => {
  it('joins truthy class values', () => {
    expect(cn('a', 'b', 'c')).toBe('a b c')
  })

  it('drops falsy values', () => {
    expect(cn('a', false, null, undefined, '', 0, 'b')).toBe('a b')
  })

  it('flattens arrays of class values', () => {
    expect(cn(['a', 'b'], 'c', ['d'])).toBe('a b c d')
  })

  it('lets the later Tailwind utility win on a conflict', () => {
    expect(cn('p-2', 'p-4')).toBe('p-4')
    expect(cn('text-sm text-zinc-500', 'text-lg')).toBe('text-zinc-500 text-lg')
  })

  it('keeps non-conflicting utilities side by side', () => {
    expect(cn('flex', 'gap-2', 'items-center')).toBe('flex gap-2 items-center')
  })

  it('lets a consumer override a primitive default', () => {
    const primitiveDefaults = 'flex flex-col gap-2 text-center'
    const consumerOverride = 'gap-1 text-left'
    expect(cn(primitiveDefaults, consumerOverride)).toBe('flex flex-col gap-1 text-left')
  })
})
