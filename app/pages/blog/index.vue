<script setup lang="ts">
useSeoMeta({ title: 'Blog' })
</script>

<template>
  <div class="flex flex-col gap-8">
    <header class="flex flex-col gap-2">
      <h2 class="text-3xl font-semibold tracking-tight text-highlighted">Blog</h2>
      <p class="text-muted">Notes on what I build and run.</p>
    </header>
    <ul class="flex flex-col gap-6">
      <li v-for="post in posts" :key="post.title" class="flex flex-col gap-1">
        <time :datetime="post.date" class="text-sm text-muted">{{ formatDate(post.date) }}</time>
        <h3 class="text-lg font-semibold text-highlighted">{{ post.title }}</h3>
        <p class="text-muted">{{ post.summary }}</p>
      </li>
    </ul>
  </div>
</template>