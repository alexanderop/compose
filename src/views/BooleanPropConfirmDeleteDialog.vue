<!--
  ANTIPATTERN call site for the boolean-prop-sprawl dialog.
  Notice how the variant is encoded as a stack of flags (`mode`,
  `confirm-variant`, `trigger-variant`, `:show-cancel`, `:show-confirm`).
  Compare with views/ConfirmDeleteDialog.vue, which describes the same
  variant by composing primitives in the template tree instead.
-->
<script setup lang="ts">
import BooleanPropDialog from '@/components/monolithic/BooleanPropDialog.vue'

function confirmDelete() {
  console.info('[delete-boolprop] confirmed')
}
</script>

<template>
  <BooleanPropDialog
    cancel-label="Cancel"
    confirm-label="Delete account"
    confirm-variant="destructive"
    description="This will permanently delete your account and remove all your data from our servers."
    mode="confirm"
    :show-cancel="true"
    :show-confirm="true"
    title="Are you absolutely sure?"
    trigger-label="Delete account"
    trigger-variant="destructive"
    @confirm="confirmDelete"
  />
</template>
