<script setup lang="ts">
import { watch } from 'vue'
import { provideTabsState } from '@/composables/useTabs'

const active = defineModel<string>({ required: true })

const ctx = provideTabsState(active.value)

watch(active, (v) => {
  if (v !== ctx.active.value) ctx.setActive(v)
})
watch(ctx.active, (v) => {
  if (v !== active.value) active.value = v
})
</script>

<template>
  <div data-slot="tabs">
    <slot />
  </div>
</template>
