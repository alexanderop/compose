<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { useDialog } from '@/composables/useDialog'
import { cn } from '@/lib/utils'
import Slot from './Slot'

const props = defineProps<{
  class?: HTMLAttributes['class']
  asChild?: boolean
}>()

const { open, setOpen, triggerRef, contentId } = useDialog()

function handleOpen(e: MouseEvent) {
  triggerRef.value = e.currentTarget as HTMLElement
  setOpen(true)
}
</script>

<template>
  <Slot
    v-if="props.asChild"
    :aria-controls="contentId"
    :aria-expanded="open"
    :data-state="open ? 'open' : 'closed'"
    data-slot="dialog-trigger"
    @click="handleOpen"
  >
    <slot />
  </Slot>
  <button
    v-else
    :aria-controls="contentId"
    :aria-expanded="open"
    :class="
      cn(
        'inline-flex items-center rounded-md bg-zinc-900 px-3 py-1.5 text-sm font-medium text-white hover:bg-zinc-800 focus:ring-2 focus:ring-zinc-400 focus:outline-none',
        props.class,
      )
    "
    :data-state="open ? 'open' : 'closed'"
    data-slot="dialog-trigger"
    type="button"
    @click="handleOpen"
  >
    <slot />
  </button>
</template>
