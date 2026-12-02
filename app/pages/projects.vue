<script setup lang="ts">
useSeoMeta({ title: 'Projects' })
</script>

<template>
  <div class="flex flex-col gap-8">
    <header class="flex flex-col gap-2">
      <h2 class="text-3xl font-semibold tracking-tight text-highlighted">Projects</h2>
      <p class="text-muted">Things I've built, from web apps to server setups.</p>
    </header>
    <div class="grid gap-4 sm:grid-cols-2">
      <ProjectCard v-for="p in projects" :key="p.title" :project="p" />
    </div>
  </div>
</template>