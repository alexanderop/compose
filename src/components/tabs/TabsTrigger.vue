<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { onBeforeUnmount, onMounted } from 'vue'
import { useTabs } from '@/composables/useTabs'
import { cn } from '@/lib/utils'

const props = defineProps<{ value: string; class?: HTMLAttributes['class'] }>()

const { setActive, register, unregister, focusSibling, tabId, panelId, isActive } = useTabs()
const active = isActive(props.value)

onMounted(() => register(props.value))
onBeforeUnmount(() => unregister(props.value))

function onKeydown(e: KeyboardEvent) {
  if (e.key === 'ArrowRight') {
    e.preventDefault()
    focusSibling(props.value, 1)
  } else if (e.key === 'ArrowLeft') {
    e.preventDefault()
    focusSibling(props.value, -1)
  }
}
</script>

<template>
  <button
    :id="tabId(props.value)"
    :aria-controls="panelId(props.value)"
    :aria-selected="active"
    :class="
      cn(
        'rounded px-3 py-1.5 text-sm font-medium text-zinc-600 transition-colors',
        'hover:text-zinc-900 focus:ring-2 focus:ring-zinc-400 focus:outline-none',
        'data-[state=active]:bg-white data-[state=active]:text-zinc-900 data-[state=active]:shadow-sm',
        props.class,
      )
    "
    :data-state="active ? 'active' : 'inactive'"
    data-slot="tabs-trigger"
    role="tab"
    :tabindex="active ? 0 : -1"
    type="button"
    @click="setActive(props.value)"
    @keydown="onKeydown"
  >
    <slot />
  </button>
</template>
