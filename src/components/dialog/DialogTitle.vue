<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { useDialog } from '@/composables/useDialog'
import { cn } from '@/lib/utils'

const props = defineProps<{ class?: HTMLAttributes['class'] }>()

const { titleId } = useDialog()
</script>

<template>
  <h2
    :id="titleId"
    :class="cn('text-lg font-semibold text-zinc-900', props.class)"
    data-slot="dialog-title"
  >
    <slot />
  </h2>
</template>
