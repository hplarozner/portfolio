<script setup lang="ts">
useSeoMeta({ title: 'Resume' })
</script>

<template>
  <div class="flex flex-col gap-10">
    <header class="flex items-start justify-between gap-4">
      <div class="flex flex-col gap-2">
        <h2 class="text-3xl font-semibold tracking-tight text-highlighted">Resume</h2>
        <p class="text-muted">{{ profile.role }}</p>
      </div>
      <!-- Put your PDF at /public/resume.pdf -->
      <UButton label="Download PDF" to="/resume.pdf" external download icon="i-lucide-download" color="neutral" variant="outline" />
    </header>

    <section class="flex flex-col gap-5">
      <h3 class="text-lg font-semibold text-highlighted">Experience</h3>
      <div v-for="job in experience" :key="job.role + job.period" class="flex flex-col gap-1">
        <div class="flex flex-wrap items-baseline justify-between gap-x-4">
          <p class="font-medium text-highlighted">{{ job.role }} <span class="font-normal text-muted">at {{ job.org }}</span></p>
          <p class="text-sm text-muted">{{ job.period }}</p>
        </div>
        <ul class="list-disc pl-5 text-muted">
          <li v-for="pt in job.points" :key="pt">{{ pt }}</li>
        </ul>
      </div>
    </section>

    <section class="flex flex-col gap-4">
      <h3 class="text-lg font-semibold text-highlighted">Education</h3>
      <div v-for="e in education" :key="e.degree" class="flex flex-wrap items-baseline justify-between gap-x-4">
        <p class="text-highlighted">{{ e.degree }}, <span class="text-muted">{{ e.org }}</span></p>
        <p class="text-sm text-muted">{{ e.period }}</p>
      </div>
    </section>

    <section class="flex flex-col gap-4">
      <h3 class="text-lg font-semibold text-highlighted">Skills</h3>
      <div class="flex flex-wrap gap-2">
        <UBadge v-for="s in skills" :key="s" :label="s" color="neutral" variant="subtle" />
      </div>
    </section>
  </div>
</template>