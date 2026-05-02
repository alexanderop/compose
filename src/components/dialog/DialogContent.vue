<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { nextTick, onUnmounted, ref, watch } from 'vue'
import DialogOverlay from './DialogOverlay.vue'
import { useDialog } from '@/composables/useDialog'
import { cn } from '@/lib/utils'

const props = defineProps<{ class?: HTMLAttributes['class'] }>()

const { open, setOpen, triggerRef, contentId, titleId, descriptionId } = useDialog()

const contentRef = ref<HTMLElement | null>(null)

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'

function getFocusable(): HTMLElement[] {
  if (!contentRef.value) return []
  return Array.from(contentRef.value.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR))
}

function onKeyDown(e: KeyboardEvent) {
  if (!open.value) return
  if (e.key === 'Escape') {
    e.preventDefault()
    setOpen(false)
    return
  }
  if (e.key !== 'Tab') return

  const focusables = getFocusable()
  if (focusables.length === 0) return
  const first = focusables[0]!
  const last = focusables[focusables.length - 1]!
  const active = document.activeElement
  if (e.shiftKey && active === first) {
    e.preventDefault()
    last.focus()
  } else if (!e.shiftKey && active === last) {
    e.preventDefault()
    first.focus()
  }
}

watch(open, async (now, prev) => {
  if (now && !prev) {
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKeyDown)
    await nextTick()
    const [first] = getFocusable()
    first?.focus()
  } else if (!now && prev) {
    document.body.style.overflow = ''
    window.removeEventListener('keydown', onKeyDown)
    triggerRef.value?.focus()
  }
})

onUnmounted(() => {
  document.body.style.overflow = ''
  window.removeEventListener('keydown', onKeyDown)
})
</script>

<template>
  <Teleport to="body">
    <Transition
      enter-active-class="transition duration-150 ease-out"
      enter-from-class="opacity-0"
      enter-to-class="opacity-100"
      leave-active-class="transition duration-100 ease-in"
      leave-from-class="opacity-100"
      leave-to-class="opacity-0"
    >
      <div v-if="open" class="fixed inset-0 z-40">
        <DialogOverlay />
        <div
          :id="contentId"
          ref="contentRef"
          :aria-describedby="descriptionId"
          :aria-labelledby="titleId"
          aria-modal="true"
          :class="
            cn(
              'fixed top-1/2 left-1/2 z-50 w-full max-w-md -translate-x-1/2 -translate-y-1/2 rounded-lg bg-white p-6 shadow-lg outline-none',
              props.class,
            )
          "
          data-slot="dialog-content"
          :data-state="open ? 'open' : 'closed'"
          role="dialog"
          tabindex="-1"
        >
          <slot />
        </div>
      </div>
    </Transition>
  </Teleport>
</template>
