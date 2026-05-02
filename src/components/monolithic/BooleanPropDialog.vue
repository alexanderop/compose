<!--
  ANTIPATTERN: boolean prop sprawl.
  One "god" Dialog component that tries to cover every variant via boolean
  props (`mode`, `showHeader`, `showDescription`, `showCancel`, `showConfirm`,
  `showSecondary`, `showCloseIcon`, `confirmVariant`, `triggerVariant`,
  `headerCentered`, …) and a stack of `v-if` branches inside.

  Every new variant adds another flag. Removing one is terrifying because
  nobody knows which combination of flags any given caller relies on. The
  consumer gets a flat, deceptively simple API:

      <BooleanPropDialog
        mode="confirm"
        title="…"
        description="…"
        :show-cancel="true"
        :show-confirm="true"
        confirm-variant="destructive"
        trigger-label="Delete account"
        trigger-variant="destructive"
        @confirm="…"
      />

  …which collapses the moment a designer asks for a checkbox in the footer,
  a custom layout in the header, or a dialog with no description.

  Compare with the compound version in views/ConfirmDeleteDialog.vue and
  views/ProfileEditDialog.vue — same use cases, no flags.
-->
<script setup lang="ts">
import { onUnmounted, ref, useId, watch } from 'vue'

type Mode = 'confirm' | 'edit'
type Variant = 'primary' | 'destructive'

const props = withDefaults(
  defineProps<{
    mode?: Mode
    title: string
    description?: string
    showHeader?: boolean
    showDescription?: boolean
    showFooter?: boolean
    showCancel?: boolean
    showConfirm?: boolean
    showSecondary?: boolean
    showCloseIcon?: boolean
    cancelLabel?: string
    confirmLabel?: string
    secondaryLabel?: string
    confirmVariant?: Variant
    triggerLabel: string
    triggerVariant?: Variant
    headerCentered?: boolean
    disableConfirm?: boolean
    editName?: string
    editBio?: string
  }>(),
  {
    mode: 'confirm',
    description: undefined,
    showHeader: true,
    showDescription: true,
    showFooter: true,
    showCancel: true,
    showConfirm: true,
    showSecondary: false,
    showCloseIcon: false,
    cancelLabel: 'Cancel',
    confirmLabel: 'Confirm',
    secondaryLabel: undefined,
    confirmVariant: 'primary',
    triggerVariant: 'primary',
    headerCentered: false,
    disableConfirm: false,
    editName: '',
    editBio: '',
  },
)

const emit = defineEmits<{
  confirm: []
  cancel: []
  secondary: []
  'update:editName': [value: string]
  'update:editBio': [value: string]
}>()

const open = ref(false)
const titleId = useId() ?? 'boolprop-title'
const descriptionId = useId() ?? 'boolprop-description'

function setOpen(value: boolean) {
  open.value = value
}

function onConfirm() {
  emit('confirm')
  setOpen(false)
}

function onCancel() {
  emit('cancel')
  setOpen(false)
}

function onSecondary() {
  emit('secondary')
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
    v-if="props.triggerVariant === 'destructive'"
    class="inline-flex items-center rounded-md bg-red-600 px-3 py-1.5 text-sm font-medium text-white hover:bg-red-700 focus:ring-2 focus:ring-red-300 focus:outline-none"
    type="button"
    @click="setOpen(true)"
  >
    {{ props.triggerLabel }}
  </button>
  <button
    v-else
    class="inline-flex items-center rounded-md bg-zinc-900 px-3 py-1.5 text-sm font-medium text-white hover:bg-zinc-800 focus:ring-2 focus:ring-zinc-400 focus:outline-none"
    type="button"
    @click="setOpen(true)"
  >
    {{ props.triggerLabel }}
  </button>

  <Teleport to="body">
    <div v-if="open" class="fixed inset-0 z-40">
      <div
        aria-hidden="true"
        class="fixed inset-0 z-40 bg-black/50"
        @click="setOpen(false)"
      />
      <div
        :aria-describedby="props.description && props.showDescription ? descriptionId : undefined"
        :aria-labelledby="props.showHeader ? titleId : undefined"
        aria-modal="true"
        class="fixed top-1/2 left-1/2 z-50 w-full max-w-md -translate-x-1/2 -translate-y-1/2 rounded-lg bg-white p-6 shadow-lg"
        role="dialog"
        tabindex="-1"
      >
        <button
          v-if="props.showCloseIcon"
          aria-label="Close"
          class="absolute top-3 right-3 rounded p-1 text-zinc-500 hover:bg-zinc-100 hover:text-zinc-900"
          type="button"
          @click="setOpen(false)"
        >
          ×
        </button>

        <div
          v-if="props.showHeader"
          :class="[
            'flex flex-col gap-2',
            props.headerCentered ? 'text-center' : 'text-left',
          ]"
        >
          <h2 :id="titleId" class="text-lg font-semibold text-zinc-900">
            {{ props.title }}
          </h2>
          <p
            v-if="props.description && props.showDescription"
            :id="descriptionId"
            class="text-sm text-zinc-500"
          >
            {{ props.description }}
          </p>
        </div>

        <div v-if="props.mode === 'edit'" class="mt-4 flex flex-col gap-3">
          <label class="flex flex-col gap-1 text-sm">
            <span class="font-medium text-zinc-700">Name</span>
            <input
              :value="props.editName"
              class="rounded-md border border-zinc-200 px-3 py-1.5 text-sm outline-none focus:border-zinc-400"
              type="text"
              @input="emit('update:editName', ($event.target as HTMLInputElement).value)"
            />
          </label>
          <label class="flex flex-col gap-1 text-sm">
            <span class="font-medium text-zinc-700">Bio</span>
            <textarea
              :value="props.editBio"
              class="min-h-[60px] resize-none rounded-md border border-zinc-200 px-3 py-1.5 text-sm outline-none focus:border-zinc-400"
              @input="emit('update:editBio', ($event.target as HTMLTextAreaElement).value)"
            />
          </label>
        </div>

        <div
          v-if="props.showFooter"
          class="mt-6 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end"
        >
          <button
            v-if="props.showSecondary && props.secondaryLabel"
            class="rounded-md border border-zinc-200 bg-white px-3 py-1.5 text-sm font-medium text-zinc-700 hover:bg-zinc-50 sm:mr-auto"
            type="button"
            @click="onSecondary"
          >
            {{ props.secondaryLabel }}
          </button>
          <button
            v-if="props.showCancel"
            class="rounded-md border border-zinc-200 bg-white px-3 py-1.5 text-sm font-medium text-zinc-700 hover:bg-zinc-50"
            type="button"
            @click="onCancel"
          >
            {{ props.cancelLabel }}
          </button>
          <button
            v-if="props.showConfirm && props.confirmVariant === 'destructive'"
            :disabled="props.disableConfirm"
            class="rounded-md bg-red-600 px-3 py-1.5 text-sm font-medium text-white hover:bg-red-700 disabled:opacity-50"
            type="button"
            @click="onConfirm"
          >
            {{ props.confirmLabel }}
          </button>
          <button
            v-else-if="props.showConfirm"
            :disabled="props.disableConfirm"
            class="rounded-md bg-zinc-900 px-3 py-1.5 text-sm font-medium text-white hover:bg-zinc-800 disabled:opacity-50"
            type="button"
            @click="onConfirm"
          >
            {{ props.confirmLabel }}
          </button>
        </div>
      </div>
    </div>
  </Teleport>
</template>
