<script setup lang="ts">
import ConfirmDeleteDialog from '@/views/ConfirmDeleteDialog.vue'
import ProfileEditDialog from '@/views/ProfileEditDialog.vue'
import ConvenienceConfirmDialog from '@/views/ConvenienceConfirmDialog.vue'
import SignOutConfirmDialog from '@/views/SignOutConfirmDialog.vue'
import SettingsMenuDialog from '@/views/SettingsMenuDialog.vue'
import ShareDialog from '@/views/ShareDialog.vue'
import MonolithicConfirmDeleteDialog from '@/components/monolithic/MonolithicConfirmDeleteDialog.vue'
import MonolithicProfileEditDialog from '@/components/monolithic/MonolithicProfileEditDialog.vue'
import { ref } from 'vue'
import BooleanPropConfirmDeleteDialog from '@/views/BooleanPropConfirmDeleteDialog.vue'
import BooleanPropProfileEditDialog from '@/views/BooleanPropProfileEditDialog.vue'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/tabs'

const billing = ref('plan')
const account = ref('profile')

const booleanPropDialogs = [
  {
    title: 'Confirm destructive action (boolean-prop)',
    file: 'views/BooleanPropConfirmDeleteDialog.vue',
    component: BooleanPropConfirmDeleteDialog,
  },
  {
    title: 'Edit profile form (boolean-prop)',
    file: 'views/BooleanPropProfileEditDialog.vue',
    component: BooleanPropProfileEditDialog,
  },
] as const

const monolithicDialogs = [
  {
    title: 'Confirm destructive action (monolithic)',
    file: 'components/monolithic/MonolithicConfirmDeleteDialog.vue',
    component: MonolithicConfirmDeleteDialog,
  },
  {
    title: 'Edit profile form (monolithic)',
    file: 'components/monolithic/MonolithicProfileEditDialog.vue',
    component: MonolithicProfileEditDialog,
  },
] as const

const compoundDialogs = [
  {
    title: 'Confirm destructive action (compound)',
    file: 'views/ConfirmDeleteDialog.vue',
    component: ConfirmDeleteDialog,
  },
  {
    title: 'Edit profile form (compound)',
    file: 'views/ProfileEditDialog.vue',
    component: ProfileEditDialog,
  },
] as const
</script>

<template>
  <main class="mx-auto max-w-5xl px-6 py-12 font-sans">
    <header class="mb-12">
      <h1 class="text-2xl font-semibold text-zinc-900">Compound dialogs in Vue</h1>
      <p class="mt-2 max-w-2xl text-sm text-zinc-600">
        A reference for the compound component pattern, contrasted with the duplicated-monolith
        approach it replaces.
      </p>
    </header>

    <section class="mb-16">
      <h2 class="mb-1 text-sm font-semibold tracking-wide text-zinc-500 uppercase">
        Smell #1 — boolean prop sprawl
      </h2>
      <p class="mb-6 max-w-2xl text-sm text-zinc-600">
        One god
        <code class="rounded bg-zinc-100 px-1 py-0.5">&lt;BooleanPropDialog&gt;</code>
        tries to cover every variant via flags
        (<code class="rounded bg-zinc-100 px-1 py-0.5">mode</code>,
        <code class="rounded bg-zinc-100 px-1 py-0.5">showHeader</code>,
        <code class="rounded bg-zinc-100 px-1 py-0.5">showCancel</code>,
        <code class="rounded bg-zinc-100 px-1 py-0.5">showConfirm</code>,
        <code class="rounded bg-zinc-100 px-1 py-0.5">confirmVariant</code>, …) and a stack of
        <code class="rounded bg-zinc-100 px-1 py-0.5">v-if</code> branches inside. The compound
        column expresses the same two variants by composing primitives in the template — no flags.
      </p>

      <blockquote
        class="mb-6 border-l-2 border-zinc-300 pl-4 text-sm text-zinc-600 italic"
      >
        "If you have a boolean prop that determines which component tree is getting rendered
        from the parent, you can kind of imagine me looking over your shoulder and shaking my
        head." — Fernando Rojo, <em>Composition Is All You Need</em>
      </blockquote>

      <div class="grid gap-8 md:grid-cols-2">
        <div>
          <h3 class="mb-3 text-xs font-semibold tracking-wide text-red-700 uppercase">
            Boolean-prop god component (the problem)
          </h3>
          <ul class="flex flex-col gap-4">
            <li
              v-for="d in booleanPropDialogs"
              :key="d.title"
              class="rounded-lg border border-zinc-200 p-4"
            >
              <header class="mb-3 flex items-baseline justify-between gap-2">
                <h4 class="text-sm font-medium text-zinc-900">{{ d.title }}</h4>
                <code class="text-[11px] text-zinc-500">{{ d.file }}</code>
              </header>
              <component :is="d.component" />
            </li>
          </ul>
          <p class="mt-3 text-xs text-zinc-500">
            Every variant adds another flag to
            <code class="rounded bg-zinc-100 px-1 py-0.5"
              >src/components/monolithic/BooleanPropDialog.vue</code
            >. Removing one is terrifying because nobody knows which combinations are in use.
          </p>
        </div>

        <div>
          <h3 class="mb-3 text-xs font-semibold tracking-wide text-emerald-700 uppercase">
            Compound (the solution)
          </h3>
          <ul class="flex flex-col gap-4">
            <li
              v-for="d in compoundDialogs"
              :key="d.title"
              class="rounded-lg border border-zinc-200 p-4"
            >
              <header class="mb-3 flex items-baseline justify-between gap-2">
                <h4 class="text-sm font-medium text-zinc-900">{{ d.title }}</h4>
                <code class="text-[11px] text-zinc-500">{{ d.file }}</code>
              </header>
              <component :is="d.component" />
            </li>
          </ul>
          <p class="mt-3 text-xs text-zinc-500">
            The tree expresses the variant. Want a checkbox in the footer? Drop one in. Need a
            dialog with no description? Don't render
            <code class="rounded bg-zinc-100 px-1 py-0.5">DialogDescription</code>. No flags
            touched.
          </p>
        </div>
      </div>
    </section>

    <section>
      <h2 class="mb-1 text-sm font-semibold tracking-wide text-zinc-500 uppercase">
        Smell #2 — duplicated monolith (before / after)
      </h2>
      <p class="mb-6 max-w-2xl text-sm text-zinc-600">
        Both columns render and behave the same. The
        <strong class="text-zinc-900">monolithic</strong> column rebuilds the entire shell — overlay,
        escape handler, scroll lock,
        <em>footer markup</em> — inside every variant file. The
        <strong class="text-zinc-900">compound</strong> column hands the consumer a tree of
        primitives and shares everything.
      </p>

      <div
        class="mb-6 rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900"
        role="note"
      >
        <p class="font-medium">Try the change-the-footer-once exercise:</p>
        <ol class="mt-2 list-decimal space-y-1 pl-5">
          <li>
            Open
            <code class="rounded bg-amber-100 px-1 py-0.5"
              >src/components/dialog/DialogFooter.vue</code
            >
            and change <code class="rounded bg-amber-100 px-1 py-0.5">gap-2</code> to
            <code class="rounded bg-amber-100 px-1 py-0.5">gap-6</code>.
          </li>
          <li>Both compound dialogs update from one edit.</li>
          <li>
            To do the same to the monolithic dialogs, you'd edit
            <code class="rounded bg-amber-100 px-1 py-0.5">MonolithicConfirmDeleteDialog.vue</code>
            <em>and</em>
            <code class="rounded bg-amber-100 px-1 py-0.5">MonolithicProfileEditDialog.vue</code>
            — and grep every other monolith you've already shipped.
          </li>
        </ol>
      </div>

      <div class="grid gap-8 md:grid-cols-2">
        <div>
          <h3 class="mb-3 text-xs font-semibold tracking-wide text-red-700 uppercase">
            Monolithic (the problem)
          </h3>
          <ul class="flex flex-col gap-4">
            <li
              v-for="d in monolithicDialogs"
              :key="d.title"
              class="rounded-lg border border-zinc-200 p-4"
            >
              <header class="mb-3 flex items-baseline justify-between gap-2">
                <h4 class="text-sm font-medium text-zinc-900">{{ d.title }}</h4>
                <code class="text-[11px] text-zinc-500">{{ d.file }}</code>
              </header>
              <component :is="d.component" />
            </li>
          </ul>
          <p class="mt-3 text-xs text-zinc-500">
            Footer markup is duplicated across both files. Every change costs N edits.
          </p>
        </div>

        <div>
          <h3 class="mb-3 text-xs font-semibold tracking-wide text-emerald-700 uppercase">
            Compound (the solution)
          </h3>
          <ul class="flex flex-col gap-4">
            <li
              v-for="d in compoundDialogs"
              :key="d.title"
              class="rounded-lg border border-zinc-200 p-4"
            >
              <header class="mb-3 flex items-baseline justify-between gap-2">
                <h4 class="text-sm font-medium text-zinc-900">{{ d.title }}</h4>
                <code class="text-[11px] text-zinc-500">{{ d.file }}</code>
              </header>
              <component :is="d.component" />
            </li>
          </ul>
          <p class="mt-3 text-xs text-zinc-500">
            Footer lives in
            <code class="rounded bg-zinc-100 px-1 py-0.5"
              >src/components/dialog/DialogFooter.vue</code
            >. One edit propagates to every dialog that uses it.
          </p>
        </div>
      </div>
    </section>

    <section class="mt-16">
      <h2 class="mb-1 text-sm font-semibold tracking-wide text-zinc-500 uppercase">
        Convenience layer (built on the primitives)
      </h2>
      <p class="mb-6 max-w-2xl text-sm text-zinc-600">
        Once a compound API exists, someone will ask for a flat
        <code class="rounded bg-zinc-100 px-1 py-0.5">&lt;ConfirmDialog title=… /&gt;</code>
        shortcut. Don't add it as flags on
        <code class="rounded bg-zinc-100 px-1 py-0.5">&lt;Dialog&gt;</code> — build it
        <em>on top</em> of the primitives. The convenience layer composes
        <code class="rounded bg-zinc-100 px-1 py-0.5">Dialog</code>,
        <code class="rounded bg-zinc-100 px-1 py-0.5">DialogTrigger</code>,
        <code class="rounded bg-zinc-100 px-1 py-0.5">DialogContent</code>, … internally and uses
        <code class="rounded bg-zinc-100 px-1 py-0.5">as-child</code> to absorb the consumer's
        trigger element.
      </p>

      <div class="grid gap-8 md:grid-cols-2">
        <div>
          <h3 class="mb-3 text-xs font-semibold tracking-wide text-zinc-500 uppercase">
            Primitives, manually composed
          </h3>
          <div class="rounded-lg border border-zinc-200 p-4">
            <header class="mb-3 flex items-baseline justify-between gap-2">
              <h4 class="text-sm font-medium text-zinc-900">Confirm destructive action</h4>
              <code class="text-[11px] text-zinc-500">views/ConfirmDeleteDialog.vue</code>
            </header>
            <ConfirmDeleteDialog />
          </div>
          <p class="mt-3 text-xs text-zinc-500">
            ~30 lines of template assembling 8 primitives. Maximum control.
          </p>
        </div>

        <div>
          <h3 class="mb-3 text-xs font-semibold tracking-wide text-zinc-500 uppercase">
            Convenience component (same UX)
          </h3>
          <div class="rounded-lg border border-zinc-200 p-4">
            <header class="mb-3 flex items-baseline justify-between gap-2">
              <h4 class="text-sm font-medium text-zinc-900">ConfirmDialog (flat API)</h4>
              <code class="text-[11px] text-zinc-500">views/ConvenienceConfirmDialog.vue</code>
            </header>
            <ConvenienceConfirmDialog />
          </div>
          <p class="mt-3 text-xs text-zinc-500">
            <code class="rounded bg-zinc-100 px-1 py-0.5">&lt;ConfirmDialog title :description :destructive @confirm /&gt;</code>.
            The trigger comes in via
            <code class="rounded bg-zinc-100 px-1 py-0.5">#trigger</code>
            +
            <code class="rounded bg-zinc-100 px-1 py-0.5">as-child</code>.
          </p>
        </div>
      </div>
    </section>

    <section class="mt-16">
      <h2 class="mb-1 text-sm font-semibold tracking-wide text-zinc-500 uppercase">
        Compound state with VueUse <code class="rounded bg-zinc-100 px-1 py-0.5">createInjectionState</code>
      </h2>
      <p class="mb-6 max-w-2xl text-sm text-zinc-600">
        The dialog primitives wire <code class="rounded bg-zinc-100 px-1 py-0.5">provide</code> /
        <code class="rounded bg-zinc-100 px-1 py-0.5">inject</code> by hand
        (see <code class="rounded bg-zinc-100 px-1 py-0.5">composables/useDialog.ts</code>).
        VueUse's
        <a
          class="underline hover:text-zinc-900"
          href="https://vueuse.org/shared/createInjectionState/"
          rel="noopener"
          target="_blank"
          >createInjectionState</a
        >
        collapses that boilerplate into one factory and gives you typed
        <code class="rounded bg-zinc-100 px-1 py-0.5">useProvide</code> /
        <code class="rounded bg-zinc-100 px-1 py-0.5">use*</code> hooks for free —
        see <code class="rounded bg-zinc-100 px-1 py-0.5">composables/useTabs.ts</code>.
      </p>

      <p class="mb-6 max-w-2xl text-sm text-zinc-600">
        The two tab groups below render <em>independently</em> — each
        <code class="rounded bg-zinc-100 px-1 py-0.5">&lt;Tabs&gt;</code> root provides its own
        scoped state to its descendants. That's the key win over a global Pinia store: state lives
        with the subtree, not the app.
      </p>

      <div class="grid gap-6 md:grid-cols-2">
        <section class="rounded-lg border border-zinc-200 p-4">
          <h4 class="mb-3 text-sm font-medium text-zinc-900">Billing</h4>
          <Tabs v-model="billing">
            <TabsList label="Billing sections">
              <TabsTrigger value="plan">Plan</TabsTrigger>
              <TabsTrigger value="invoices">Invoices</TabsTrigger>
              <TabsTrigger value="usage">Usage</TabsTrigger>
            </TabsList>
            <TabsContent value="plan">You're on the Pro plan, $20/month.</TabsContent>
            <TabsContent value="invoices">No outstanding invoices.</TabsContent>
            <TabsContent value="usage">12,430 / 50,000 requests this month.</TabsContent>
          </Tabs>
          <p class="mt-3 text-xs text-zinc-500">Active: <code>{{ billing }}</code></p>
        </section>

        <section class="rounded-lg border border-zinc-200 p-4">
          <h4 class="mb-3 text-sm font-medium text-zinc-900">Account</h4>
          <Tabs v-model="account">
            <TabsList label="Account sections">
              <TabsTrigger value="profile">Profile</TabsTrigger>
              <TabsTrigger value="security">Security</TabsTrigger>
              <TabsTrigger value="notifications">Notifications</TabsTrigger>
            </TabsList>
            <TabsContent value="profile">Update your name, avatar, and bio.</TabsContent>
            <TabsContent value="security">Two-factor auth is enabled.</TabsContent>
            <TabsContent value="notifications">Email digests: weekly.</TabsContent>
          </Tabs>
          <p class="mt-3 text-xs text-zinc-500">Active: <code>{{ account }}</code></p>
        </section>
      </div>

      <p class="mt-3 text-xs text-zinc-500">
        Try keyboard nav: focus a tab, then ←/→ to move between siblings within that group only.
      </p>
    </section>

    <section class="mt-16">
      <h2 class="mb-1 text-sm font-semibold tracking-wide text-zinc-500 uppercase">
        Showcase: as-child, data-state, cn() in action
      </h2>
      <p class="mb-6 max-w-2xl text-sm text-zinc-600">
        Three more variants, each leaning on a different escape hatch the primitives expose. The
        underlying <code class="rounded bg-zinc-100 px-1 py-0.5">Dialog</code> primitives are
        unchanged — only the call sites differ.
      </p>

      <div class="grid gap-8 md:grid-cols-3">
        <article class="flex flex-col gap-3">
          <header>
            <h3 class="text-sm font-medium text-zinc-900">Sign-out confirm</h3>
            <p class="mt-1 text-xs text-zinc-500">
              Same <code class="rounded bg-zinc-100 px-1 py-0.5">ConfirmDialog</code> convenience
              component, non-destructive. Demonstrates that the convenience layer is reusable.
            </p>
          </header>
          <SignOutConfirmDialog />
        </article>

        <article class="flex flex-col gap-3">
          <header>
            <h3 class="text-sm font-medium text-zinc-900">Settings menu trigger</h3>
            <p class="mt-1 text-xs text-zinc-500">
              <code class="rounded bg-zinc-100 px-1 py-0.5">as-child</code> turns a list-row button
              into the trigger; the chevron rotates via
              <code class="rounded bg-zinc-100 px-1 py-0.5"
                >group-data-[state=open]:rotate-90</code
              >.
            </p>
          </header>
          <SettingsMenuDialog />
        </article>

        <article class="flex flex-col gap-3">
          <header>
            <h3 class="text-sm font-medium text-zinc-900">Share dialog</h3>
            <p class="mt-1 text-xs text-zinc-500">
              Wider content via
              <code class="rounded bg-zinc-100 px-1 py-0.5">cn()</code> override, plus an icon close
              button via <code class="rounded bg-zinc-100 px-1 py-0.5">as-child</code> on
              <code class="rounded bg-zinc-100 px-1 py-0.5">DialogClose</code>.
            </p>
          </header>
          <ShareDialog />
        </article>
      </div>
    </section>
  </main>
</template>
