<script setup lang="ts">
import { ref, useId } from 'vue'
import { provideDialog } from '@/composables/useDialog'

const open = defineModel<boolean>('open', { default: false })
const triggerRef = ref<HTMLElement | null>(null)

const contentId = useId() ?? 'dialog-content'
const titleId = useId() ?? 'dialog-title'
const descriptionId = useId() ?? 'dialog-description'

function setOpen(value: boolean) {
  open.value = value
}

provideDialog({ open, setOpen, triggerRef, contentId, titleId, descriptionId })
</script>

<template>
  <slot />
</template>
