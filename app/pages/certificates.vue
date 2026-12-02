<script setup lang="ts">
import type { Certificate } from '~/utils/portfolio'

useSeoMeta({ title: 'Certificates' })

const issuers = [...new Set(certificates.map(c => c.issuer).filter(Boolean))] as string[]
const filter = ref('All')

const filtered = computed(() => {
  const list = filter.value === 'All'
    ? certificates
    : certificates.filter(c => c.issuer === filter.value)
  // Newest first when dates are set; entries without a date keep their order.
  return [...list].sort((a, b) => (b.date ?? '').localeCompare(a.date ?? ''))
})

const countFor = (name: string) =>
  name === 'All' ? certificates.length : certificates.filter(c => c.issuer === name).length

const open = ref(false)
const active = ref<Certificate | null>(null)
function show(c: Certificate) {
  active.value = c
  open.value = true
}
</script>

<template>
  <div class="flex flex-col gap-8">
    <header class="flex flex-col gap-3">
      <h2 class="text-4xl font-semibold tracking-tight text-highlighted">Certificates</h2>
      <p class="max-w-prose text-muted">
        {{ certificates.length }} courses and credentials from {{ issuers.length }} providers, covering containers,
        Node.js, Python, security and working with AI tools.
      </p>
    </header>

    <div class="flex flex-wrap gap-2" role="group" aria-label="Filter by issuer">
      <UButton
        v-for="name in ['All', ...issuers]"
        :key="name"
        :label="`${name} (${countFor(name)})`"
        size="sm"
        :color="filter === name ? 'primary' : 'neutral'"
        :variant="filter === name ? 'solid' : 'outline'"
        :aria-pressed="filter === name"
        @click="filter = name"
      />
    </div>

    <div class="grid items-start gap-5 sm:grid-cols-2 xl:grid-cols-3">
      <article
        v-for="c in filtered"
        :key="c.title"
        class="group overflow-hidden rounded-xl border border-default bg-default transition-colors hover:border-primary/60"
      >
        <button
          type="button"
          class="relative block w-full cursor-zoom-in bg-elevated p-3 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary"
          :aria-label="`View ${c.title} certificate`"
          @click="show(c)"
        >
          <img
            :src="c.image"
            :alt="`${c.title} certificate`"
            class="w-full rounded-md shadow-sm"
            loading="lazy"
          >
          <span
            class="absolute inset-3 flex items-center justify-center rounded-md bg-black/40 opacity-0 transition-opacity group-hover:opacity-100 group-focus-within:opacity-100 motion-reduce:transition-none"
            aria-hidden="true"
          >
            <UIcon name="i-lucide-maximize-2" class="size-6 text-white" />
          </span>
        </button>

        <div class="flex flex-col gap-2 p-4">
          <UBadge v-if="c.issuer" :label="c.issuer" color="primary" variant="subtle" size="sm" class="self-start" />
          <h3 class="font-semibold leading-snug text-highlighted">{{ c.title }}</h3>
          <p v-if="c.date || c.credentialId" class="text-sm text-muted">
            <template v-if="c.date">Issued <time :datetime="c.date">{{ formatDate(c.date) }}</time></template>
            <template v-if="c.date && c.credentialId"> · </template>
            <template v-if="c.credentialId">ID {{ c.credentialId }}</template>
          </p>
          <div v-if="c.skills?.length" class="flex flex-wrap gap-1.5">
            <UBadge v-for="s in c.skills" :key="s" :label="s" color="neutral" variant="subtle" size="sm" />
          </div>
          <UButton
            v-if="c.url"
            label="Verify credential"
            :to="c.url"
            target="_blank"
            size="sm"
            color="neutral"
            variant="outline"
            trailing-icon="i-lucide-arrow-up-right"
            class="mt-1 self-start"
          />
        </div>
      </article>
    </div>

    <UModal
      v-model:open="open"
      :title="active?.title"
      :description="active?.issuer ? `Issued by ${active.issuer}` : 'Certificate'"
      :ui="{ content: 'max-w-4xl' }"
    >
      <template #body>
        <img v-if="active" :src="active.image" :alt="`${active.title} certificate`" class="w-full rounded-md">
      </template>
    </UModal>
  </div>
</template>