<script setup lang="ts">
import { reactive, ref } from 'vue'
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

const open = ref(false)
const prefs = reactive({
  productUpdates: true,
  weeklyDigest: false,
  mentions: true,
})

function save() {
  console.info('[settings] save', { ...prefs })
  open.value = false
}
</script>

<template>
  <Dialog v-model:open="open">
    <DialogTrigger as-child>
      <button
        class="group flex w-full items-center justify-between rounded-md border border-zinc-200 bg-white px-3 py-2 text-left text-sm hover:bg-zinc-50 data-[state=open]:bg-zinc-50"
        type="button"
      >
        <span class="flex items-center gap-3">
          <span class="text-lg">🔔</span>
          <span class="font-medium text-zinc-900">Notification preferences</span>
        </span>
        <span
          aria-hidden="true"
          class="text-zinc-400 transition-transform group-data-[state=open]:rotate-90"
        >
          ▶
        </span>
      </button>
    </DialogTrigger>
    <DialogContent>
      <DialogHeader>
        <DialogTitle>Notification preferences</DialogTitle>
        <DialogDescription>Choose what we email you about.</DialogDescription>
      </DialogHeader>

      <ul class="mt-4 flex flex-col gap-3 text-sm">
        <li class="flex items-center justify-between">
          <span>Product updates</span>
          <input v-model="prefs.productUpdates" type="checkbox" />
        </li>
        <li class="flex items-center justify-between">
          <span>Weekly digest</span>
          <input v-model="prefs.weeklyDigest" type="checkbox" />
        </li>
        <li class="flex items-center justify-between">
          <span>Mentions and replies</span>
          <input v-model="prefs.mentions" type="checkbox" />
        </li>
      </ul>

      <DialogFooter>
        <DialogClose>Cancel</DialogClose>
        <button
          class="rounded-md bg-zinc-900 px-3 py-1.5 text-sm font-medium text-white hover:bg-zinc-800"
          data-slot="settings-save"
          type="button"
          @click="save"
        >
          Save
        </button>
      </DialogFooter>
    </DialogContent>
  </Dialog>
</template>
