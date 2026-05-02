<script setup lang="ts">
import { ref } from 'vue'
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/dialog'

const shareUrl = 'https://example.com/p/phoenix-abc123'
const collaborators = [
  { email: 'alex@example.com', role: 'Editor' },
  { email: 'sam@example.com', role: 'Viewer' },
  { email: 'kim@example.com', role: 'Viewer' },
]
const copied = ref(false)

async function copyLink() {
  await navigator.clipboard?.writeText(shareUrl).catch(() => {})
  copied.value = true
  setTimeout(() => (copied.value = false), 1500)
}
</script>

<template>
  <Dialog>
    <DialogTrigger>Share project</DialogTrigger>

    <!-- cn() escape hatch: widen the default max-w-md to max-w-2xl -->
    <DialogContent class="relative max-w-2xl">
      <DialogHeader>
        <DialogTitle>Share "Project Phoenix"</DialogTitle>
        <DialogDescription>
          Anyone with the link can view. Invite specific people for edit access.
        </DialogDescription>
      </DialogHeader>

      <!-- as-child on DialogClose: a custom icon button at the top-right -->
      <DialogClose as-child>
        <button
          aria-label="Close"
          class="share-close-icon absolute top-4 right-4 rounded-md p-1.5 text-zinc-400 hover:bg-zinc-100 hover:text-zinc-900"
          type="button"
        >
          ✕
        </button>
      </DialogClose>

      <div class="mt-4 flex gap-2">
        <input
          :value="shareUrl"
          class="flex-1 rounded-md border border-zinc-200 bg-zinc-50 px-3 py-1.5 text-sm text-zinc-700"
          readonly
          type="text"
        />
        <button
          class="rounded-md bg-zinc-900 px-3 py-1.5 text-sm font-medium text-white hover:bg-zinc-800"
          data-slot="share-copy"
          type="button"
          @click="copyLink"
        >
          {{ copied ? 'Copied' : 'Copy link' }}
        </button>
      </div>

      <ul class="mt-4 flex flex-col gap-2 rounded-md border border-zinc-200 p-2 text-sm">
        <li
          v-for="c in collaborators"
          :key="c.email"
          class="flex items-center justify-between rounded px-2 py-1 hover:bg-zinc-50"
        >
          <span class="text-zinc-700">{{ c.email }}</span>
          <span class="text-xs text-zinc-500">{{ c.role }}</span>
        </li>
      </ul>

      <DialogFooter>
        <DialogClose class="bg-zinc-900 text-white hover:bg-zinc-800">Done</DialogClose>
      </DialogFooter>
    </DialogContent>
  </Dialog>
</template>
