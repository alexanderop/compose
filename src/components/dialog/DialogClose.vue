<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { useDialog } from '@/composables/useDialog'
import { cn } from '@/lib/utils'
import Slot from './Slot'

const props = defineProps<{
  class?: HTMLAttributes['class']
  asChild?: boolean
}>()

const { setOpen } = useDialog()

function handleClose() {
  setOpen(false)
}
</script>

<template>
  <Slot
    v-if="props.asChild"
    data-slot="dialog-close"
    @click="handleClose"
  >
    <slot />
  </Slot>
  <button
    v-else
    :class="
      cn(
        'rounded-md border border-zinc-200 bg-white px-3 py-1.5 text-sm font-medium text-zinc-700 hover:bg-zinc-50',
        props.class,
      )
    "
    data-slot="dialog-close"
    type="button"
    @click="handleClose"
  >
    <slot>Cancel</slot>
  </button>
</template>
