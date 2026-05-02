<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { useTabs } from '@/composables/useTabs'
import { cn } from '@/lib/utils'

const props = defineProps<{ value: string; class?: HTMLAttributes['class'] }>()

const { tabId, panelId, isActive } = useTabs()
const active = isActive(props.value)
</script>

<template>
  <div
    v-if="active"
    :id="panelId(props.value)"
    :aria-labelledby="tabId(props.value)"
    :class="cn('mt-4 text-sm text-zinc-700', props.class)"
    data-slot="tabs-content"
    :data-state="active ? 'active' : 'inactive'"
    role="tabpanel"
    tabindex="0"
  >
    <slot />
  </div>
</template>
