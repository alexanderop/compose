<!--
  ANTIPATTERN: this file shows the "before" state.
  The shell (overlay, escape handler, scroll lock) is rebuilt from scratch,
  and the footer markup at the bottom of this file is duplicated verbatim
  from MonolithicConfirmDeleteDialog.vue. Compare with the compound version
  in views/ProfileEditDialog.vue.
-->
<script setup lang="ts">
import { onUnmounted, reactive, ref, useId, watch } from 'vue'

const open = ref(false)
const profile = reactive({ name: 'Alex Opalic', bio: 'Vue enthusiast' })
const titleId = useId() ?? 'monolithic-profile-title'
const descriptionId = useId() ?? 'monolithic-profile-description'

function setOpen(value: boolean) {
  open.value = value
}

function save() {
  console.info('[profile-monolithic] save', { ...profile })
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
    class="inline-flex items-center rounded-md bg-zinc-900 px-3 py-1.5 text-sm font-medium text-white hover:bg-zinc-800 focus:ring-2 focus:ring-zinc-400 focus:outline-none"
    type="button"
    @click="setOpen(true)"
  >
    Edit profile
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
          <h2 :id="titleId" class="text-lg font-semibold text-zinc-900">Edit profile</h2>
          <p :id="descriptionId" class="text-sm text-zinc-500">
            Make changes to your profile here. Click save when you're done.
          </p>
        </div>

        <form class="mt-4 flex flex-col gap-3" @submit.prevent="save">
          <label class="flex flex-col gap-1 text-sm">
            <span class="font-medium text-zinc-700">Name</span>
            <input
              v-model="profile.name"
              class="rounded-md border border-zinc-200 px-3 py-1.5 text-sm outline-none focus:border-zinc-400"
              type="text"
            />
          </label>
          <label class="flex flex-col gap-1 text-sm">
            <span class="font-medium text-zinc-700">Bio</span>
            <textarea
              v-model="profile.bio"
              class="min-h-[60px] resize-none rounded-md border border-zinc-200 px-3 py-1.5 text-sm outline-none focus:border-zinc-400"
            />
          </label>

          <!-- FOOTER: keep in sync with MonolithicConfirmDeleteDialog.vue -->
          <div class="mt-6 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
            <button
              class="rounded-md border border-zinc-200 bg-white px-3 py-1.5 text-sm font-medium text-zinc-700 hover:bg-zinc-50"
              type="button"
              @click="setOpen(false)"
            >
              Cancel
            </button>
            <button
              class="rounded-md bg-zinc-900 px-3 py-1.5 text-sm font-medium text-white hover:bg-zinc-800"
              type="submit"
            >
              Save changes
            </button>
          </div>
        </form>
      </div>
    </div>
  </Teleport>
</template>
