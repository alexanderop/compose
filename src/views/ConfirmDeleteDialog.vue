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

const open = ref(false)

function confirmDelete() {
  console.info('[delete] confirmed')
  open.value = false
}
</script>

<template>
  <Dialog v-model:open="open">
    <DialogTrigger class="bg-red-600 hover:bg-red-700 focus:ring-red-300">
      Delete account
    </DialogTrigger>
    <DialogContent>
      <DialogHeader>
        <DialogTitle>Are you absolutely sure?</DialogTitle>
        <DialogDescription>
          This will permanently delete your account and remove all your data from our servers.
        </DialogDescription>
      </DialogHeader>
      <DialogFooter>
        <DialogClose>Cancel</DialogClose>
        <button
          class="rounded-md bg-red-600 px-3 py-1.5 text-sm font-medium text-white hover:bg-red-700"
          data-slot="confirm-delete"
          type="button"
          @click="confirmDelete"
        >
          Delete account
        </button>
      </DialogFooter>
    </DialogContent>
  </Dialog>
</template>
