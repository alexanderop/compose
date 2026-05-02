<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { cn } from '@/lib/utils'

const props = defineProps<{ class?: HTMLAttributes['class']; label?: string }>()
</script>

<template>
  <div
    :aria-label="props.label"
    :class="
      cn('inline-flex items-center gap-1 rounded-md bg-zinc-100 p-1 text-sm', props.class)
    "
    data-slot="tabs-list"
    role="tablist"
  >
    <slot />
  </div>
</template>
