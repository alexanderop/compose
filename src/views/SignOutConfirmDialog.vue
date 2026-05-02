<script setup lang="ts">
import { ConfirmDialog } from '@/components/dialog'

function onSignOut() {
  console.info('[sign-out] confirmed')
}
</script>

<template>
  <ConfirmDialog
    cancel-label="Stay signed in"
    confirm-label="Sign out"
    description="You'll need to sign in again next time you visit."
    title="Sign out of your account?"
    @confirm="onSignOut"
  >
    <template #trigger>
      <button
        class="inline-flex items-center gap-2 rounded-md border border-zinc-200 bg-white px-3 py-1.5 text-sm font-medium text-zinc-700 hover:bg-zinc-50"
        type="button"
      >
        <span>↪</span>
        Sign out
      </button>
    </template>
  </ConfirmDialog>
</template>
