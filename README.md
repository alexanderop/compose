# compose

A reference project for the **compound component pattern** in Vue 3 — companion code for:

> [**Compound Components in Vue (the shadcn way)**](https://alexop.dev/posts/compound-components-in-vue-shadcn/) — alexop.dev

Read the post first; this repo is just the runnable code behind it.

## What's inside

Three side-by-side comparisons rendered on a single page:

| Smell | Before | After |
| --- | --- | --- |
| Boolean prop sprawl | `BooleanPropDialog` (one god component, flags for every variant) | Compound primitives composed in the template |
| Duplicated monolith | `MonolithicConfirmDeleteDialog` / `MonolithicProfileEditDialog` (rebuilds shell each time) | `<Dialog>` + `<DialogContent>` + `<DialogHeader>` + … sharing one shell |
| Manual `provide` / `inject` | `composables/useDialog.ts` (hand-rolled `InjectionKey` + null-check) | `composables/useTabs.ts` using VueUse's [`createInjectionState`](https://vueuse.org/shared/createInjectionState/) |

The dialog primitives (`src/components/dialog/`) follow the shadcn-style pattern with `as-child`, `data-state`, and `cn()` overrides. The tabs primitives (`src/components/tabs/`) show the same compound shape with scoped state — two independent tab groups on the same page, each owning its own state.

## Run it

```sh
npm install
npm run dev
```

Then open http://localhost:5173.

```sh
npm run type-check
npm run lint
npm run test:unit
```

## Layout

```
src/
├── components/
│   ├── dialog/          # compound primitives (Dialog, DialogContent, …)
│   ├── tabs/            # compound primitives using createInjectionState
│   └── monolithic/      # the anti-patterns the post argues against
├── composables/
│   ├── useDialog.ts     # manual provide/inject
│   └── useTabs.ts       # createInjectionState equivalent
└── views/               # call-site examples for each pattern
```
