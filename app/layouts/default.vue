<script setup lang="ts">
const open = ref(false)
const route = useRoute()
watch(() => route.fullPath, () => { open.value = false })
</script>

<template>
  <div class="min-h-screen bg-default text-default">
    <header class="sticky top-0 z-30 flex h-14 items-center justify-between border-b border-default bg-default/80 px-4 backdrop-blur lg:hidden">
      <NuxtLink to="/" class="font-semibold text-highlighted">{{ profile.name }}</NuxtLink>
      <UButton
        :icon="open ? 'i-lucide-x' : 'i-lucide-menu'"
        color="neutral"
        variant="ghost"
        aria-label="Toggle sidebar"
        :aria-expanded="open"
        @click="open = !open"
      />
    </header>

    <div v-if="open" class="fixed inset-0 z-30 bg-black/40 lg:hidden" @click="open = false" />

    <AppSidebar
      class="fixed inset-y-0 left-0 z-40 w-72 transition-transform duration-200 motion-reduce:transition-none lg:translate-x-0"
      :class="open ? 'translate-x-0' : '-translate-x-full'"
    />

    <main class="relative lg:pl-72">
      <div
        class="bg-dots pointer-events-none absolute inset-x-0 top-0 h-80 lg:left-72"
        aria-hidden="true"
      />
      <div class="relative mx-auto max-w-6xl px-6 py-12 lg:px-10 lg:py-16">
        <slot />
      </div>
    </main>
  </div>
</template>