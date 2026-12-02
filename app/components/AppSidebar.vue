<script setup lang="ts">
const route = useRoute()
const isActive = (to: string) => (to === '/' ? route.path === '/' : route.path.startsWith(to))
</script>

<template>
  <aside class="flex flex-col gap-8 overflow-y-auto border-r border-default bg-default p-6">
    <div class="flex flex-col items-center gap-4">
      <UAvatar :src="profile.avatar" :alt="profile.name" size="96" class="ring-4 ring-default shadow-2xl" />
      <div>
        <h1 class="text-xl font-semibold text-highlighted">{{ profile.name }}</h1>
        <p class="text-sm text-muted">{{ profile.role }}</p>
        <p class="mt-1 flex items-center gap-1 text-sm text-muted">
          <UIcon name="i-lucide-map-pin" class="size-4" />
          {{ profile.location }}
        </p>
      </div>
    </div>

    <nav aria-label="Main" class="flex flex-col gap-1">
      <NuxtLink
        v-for="item in nav"
        :key="item.to"
        :to="item.to"
        class="flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-primary"
        :class="isActive(item.to)
          ? 'bg-elevated text-highlighted'
          : 'text-muted hover:bg-elevated/60 hover:text-highlighted'"
        :aria-current="isActive(item.to) ? 'page' : undefined"
      >
        <UIcon :name="item.icon" class="size-4" />
        {{ item.label }}
      </NuxtLink>
    </nav>

    <div class="mt-auto flex items-center justify-between">
      <div class="flex gap-1">
        <UButton
          v-for="s in profile.socials"
          :key="s.label"
          :icon="s.icon"
          :to="s.to"
          :aria-label="s.label"
          target="_blank"
          color="neutral"
          variant="ghost"
        />
      </div>
      <UColorModeButton />
    </div>
  </aside>
</template>