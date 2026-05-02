import { inject, provide, type InjectionKey, type Ref } from 'vue'

export interface DialogContext {
  open: Ref<boolean>
  setOpen: (value: boolean) => void
  triggerRef: Ref<HTMLElement | null>
  contentId: string
  titleId: string
  descriptionId: string
}

const DialogKey: InjectionKey<DialogContext> = Symbol('dialog')

export function provideDialog(ctx: DialogContext) {
  provide(DialogKey, ctx)
}

export function useDialog(): DialogContext {
  const ctx = inject(DialogKey)
  if (!ctx) throw new Error('useDialog must be used inside <Dialog>')
  return ctx
}
