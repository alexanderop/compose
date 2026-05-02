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
const profile = reactive({ name: 'Alex Opalic', bio: 'Vue enthusiast' })

function save() {
  console.info('[profile] save', { ...profile })
  open.value = false
}
</script>

<template>
  <Dialog v-model:open="open">
    <DialogTrigger>Edit profile</DialogTrigger>
    <DialogContent>
      <DialogHeader>
        <DialogTitle>Edit profile</DialogTitle>
        <DialogDescription>
          Make changes to your profile here. Click save when you're done.
        </DialogDescription>
      </DialogHeader>
      <form class="mt-4 flex flex-col gap-3" @submit.prevent="save">
        <label class="flex flex-col gap-1 text-sm">
          <span class="font-medium text-zinc-700">Name</span>
          <input
            v-model="profile.name"
            class="rounded-md border border-zinc-200 px-3 py-1.5 text-sm outline-none focus:border-zinc-400"
            data-slot="profile-name"
            type="text"
          />
        </label>
        <label class="flex flex-col gap-1 text-sm">
          <span class="font-medium text-zinc-700">Bio</span>
          <textarea
            v-model="profile.bio"
            class="min-h-[60px] resize-none rounded-md border border-zinc-200 px-3 py-1.5 text-sm outline-none focus:border-zinc-400"
            data-slot="profile-bio"
          />
        </label>
        <DialogFooter>
          <DialogClose>Cancel</DialogClose>
          <button
            class="rounded-md bg-zinc-900 px-3 py-1.5 text-sm font-medium text-white hover:bg-zinc-800"
            data-slot="profile-save"
            type="submit"
          >
            Save changes
          </button>
        </DialogFooter>
      </form>
    </DialogContent>
  </Dialog>
</template>
