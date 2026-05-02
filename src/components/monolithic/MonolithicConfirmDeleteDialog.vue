<!--
  ANTIPATTERN: this file shows the "before" state.
  Every dialog variant rebuilds the same shell from scratch — overlay, escape
  handler, scroll lock, header, footer. The footer markup at the bottom of
  this file is duplicated verbatim in MonolithicProfileEditDialog.vue.
  Compare with the compound version in views/ConfirmDeleteDialog.vue.
-->
<script setup lang="ts">
import { onUnmounted, ref, useId, watch } from 'vue'

const open = ref(false)
const titleId = useId() ?? 'monolithic-confirm-title'
const descriptionId = useId() ?? 'monolithic-confirm-description'

function setOpen(value: boolean) {
  open.value = value
}

function confirmDelete() {
  console.info('[delete-monolithic] confirmed')
  setOpen(false)
}

function onKeyDown(e: KeyboardEvent) {
  if (open.value && e.key === 'Escape') {
    e.preventDefault()
    setOpen(false)
  }
}

watch(open, (now, prev) => {
  if (now && !prev) {
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKeyDown)
  } else if (!now && prev) {
    document.body.style.overflow = ''
    window.removeEventListener('keydown', onKeyDown)
  }
})

onUnmounted(() => {
  document.body.style.overflow = ''
  window.removeEventListener('keydown', onKeyDown)
})
</script>

<template>
  <button
    class="inline-flex items-center rounded-md bg-red-600 px-3 py-1.5 text-sm font-medium text-white hover:bg-red-700 focus:ring-2 focus:ring-red-300 focus:outline-none"
    type="button"
    @click="setOpen(true)"
  >
    Delete account
  </button>

  <Teleport to="body">
    <div v-if="open" class="fixed inset-0 z-40">
      <div
        aria-hidden="true"
        class="fixed inset-0 z-40 bg-black/50"
        @click="setOpen(false)"
      />
      <div
        :aria-describedby="descriptionId"
        :aria-labelledby="titleId"
        aria-modal="true"
        class="fixed top-1/2 left-1/2 z-50 w-full max-w-md -translate-x-1/2 -translate-y-1/2 rounded-lg bg-white p-6 shadow-lg"
        role="dialog"
        tabindex="-1"
      >
        <div class="flex flex-col gap-2 text-center sm:text-left">
          <h2 :id="titleId" class="text-lg font-semibold text-zinc-900">
            Are you absolutely sure?
          </h2>
          <p :id="descriptionId" class="text-sm text-zinc-500">
            This will permanently delete your account and remove all your data from our servers.
          </p>
        </div>

        <!-- FOOTER: keep in sync with MonolithicProfileEditDialog.vue -->
        <div class="mt-6 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
          <button
            class="rounded-md border border-zinc-200 bg-white px-3 py-1.5 text-sm font-medium text-zinc-700 hover:bg-zinc-50"
            type="button"
            @click="setOpen(false)"
          >
            Cancel
          </button>
          <button
            class="rounded-md bg-red-600 px-3 py-1.5 text-sm font-medium text-white hover:bg-red-700"
            type="button"
            @click="confirmDelete"
          >
            Delete account
          </button>
        </div>
      </div>
    </div>
  </Teleport>
</template>
