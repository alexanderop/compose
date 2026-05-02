<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { useDialog } from '@/composables/useDialog'
import { cn } from '@/lib/utils'

const props = defineProps<{ class?: HTMLAttributes['class'] }>()

const { open, setOpen } = useDialog()
</script>

<template>
  <div
    aria-hidden="true"
    :class="cn('fixed inset-0 z-40 bg-black/50', props.class)"
    data-slot="dialog-overlay"
    :data-state="open ? 'open' : 'closed'"
    @click="setOpen(false)"
  />
</template>
