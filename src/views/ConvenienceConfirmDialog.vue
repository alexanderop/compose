<script setup lang="ts">
import { ConfirmDialog } from '@/components/dialog'

function onConfirm() {
  console.info('[convenience-delete] confirmed')
}
</script>

<template>
  <ConfirmDialog
    cancel-label="Cancel"
    confirm-label="Delete account"
    description="This will permanently delete your account and remove all your data from our servers."
    destructive
    title="Are you absolutely sure?"
    @confirm="onConfirm"
  >
    <template #trigger>
      <button
        class="inline-flex items-center rounded-md bg-red-600 px-3 py-1.5 text-sm font-medium text-white hover:bg-red-700 focus:ring-2 focus:ring-red-300 focus:outline-none"
        type="button"
      >
        Delete account
      </button>
    </template>
  </ConfirmDialog>
</template>
