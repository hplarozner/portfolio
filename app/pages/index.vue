<script setup lang="ts">
useSeoMeta({ title: `${profile.name} – ${profile.role}`, description: profile.intro })
const featured = projects.filter(p => p.featured)
</script>

<template>
  <div class="flex flex-col gap-14">
    <section class="flex flex-col gap-5">
      <h2 class="text-4xl font-semibold tracking-tight text-highlighted sm:text-5xl">
        Hi, I'm {{ profile.name }}.
      </h2>
      <p class="max-w-prose text-lg text-muted">{{ profile.intro }}</p>
      <div class="flex gap-3">
        <UButton label="View projects" to="/projects" size="lg" />
        <UButton label="Get in touch" :to="`mailto:${profile.email}`" size="lg" color="neutral" variant="outline" />
      </div>
    </section>

    <section class="flex flex-col gap-3">
      <h2 class="text-lg font-semibold text-highlighted">About</h2>
      <p v-for="p in profile.about" :key="p" class="max-w-prose text-muted">{{ p }}</p>
    </section>

    <section class="flex flex-col gap-4">
      <div class="flex items-baseline justify-between">
        <h2 class="text-lg font-semibold text-highlighted">Featured projects</h2>
        <NuxtLink to="/projects" class="text-sm text-primary hover:underline">All projects</NuxtLink>
      </div>
      <div class="grid gap-4 sm:grid-cols-2">
        <ProjectCard v-for="p in featured.slice(0, 2)" :key="p.title" :project="p" />
      </div>
    </section>

    <!-- <section class="flex flex-col gap-4">
      <div class="flex items-baseline justify-between">
        <h2 class="text-lg font-semibold text-highlighted">Latest writing</h2>
        <NuxtLink to="/blog" class="text-sm text-primary hover:underline">All posts</NuxtLink>
      </div>
      <ul class="divide-y divide-default">
        <li v-for="post in posts.slice(0, 3)" :key="post.title" class="flex items-baseline justify-between gap-4 py-3">
          <span class="text-highlighted">{{ post.title }}</span>
          <time :datetime="post.date" class="shrink-0 text-sm text-muted">{{ formatDate(post.date) }}</time>
        </li>
      </ul>
    </section> -->
  </div>
</template>