<!--
  ANTIPATTERN call site for the boolean-prop-sprawl dialog.
  The "edit" variant lights up another `v-if` branch inside the god component
  to render form fields. Two-way binding for the form state has to be plumbed
  through `update:editName` / `update:editBio` events because the inputs live
  inside the dialog. Compare with views/ProfileEditDialog.vue — the compound
  version puts the form right next to its state.
-->
<script setup lang="ts">
import { reactive } from 'vue'
import BooleanPropDialog from '@/components/monolithic/BooleanPropDialog.vue'

const profile = reactive({ name: 'Alex Opalic', bio: 'Vue enthusiast' })

function save() {
  console.info('[profile-boolprop] save', { ...profile })
}
</script>

<template>
  <BooleanPropDialog
    cancel-label="Cancel"
    confirm-label="Save changes"
    confirm-variant="primary"
    description="Make changes to your profile here. Click save when you're done."
    :edit-bio="profile.bio"
    :edit-name="profile.name"
    mode="edit"
    :show-cancel="true"
    :show-confirm="true"
    title="Edit profile"
    trigger-label="Edit profile"
    trigger-variant="primary"
    @confirm="save"
    @update:edit-bio="profile.bio = $event"
    @update:edit-name="profile.name = $event"
  />
</template>
