<script setup lang="ts">
import { ref } from 'vue'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/tabs'

const billing = ref('plan')
const account = ref('profile')
</script>

<template>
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
</template>
