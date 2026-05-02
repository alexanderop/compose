<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { useDialog } from '@/composables/useDialog'
import { cn } from '@/lib/utils'

const props = defineProps<{ class?: HTMLAttributes['class'] }>()

const { descriptionId } = useDialog()
</script>

<template>
  <p
    :id="descriptionId"
    :class="cn('text-sm text-zinc-500', props.class)"
    data-slot="dialog-description"
  >
    <slot />
  </p>
</template>
