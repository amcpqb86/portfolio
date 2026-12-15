<script setup lang="ts">
definePageMeta({ layout: 'v2' })

const { data: page } = await useAsyncData('projects-page', () =>
  queryCollection('pages').path('/projects').first()
)
if (!page.value) {
  throw createError({ statusCode: 404, statusMessage: 'Page introuvable', fatal: true })
}

const { data: projects } = await useAsyncData('v2-projects', () =>
  queryCollection('projects').order('date', 'DESC').all()
)


const view = ref<'list' | 'grid'>('list')

// La barre de filtres devient une « île » quand elle est collée sous le header
const toolbar = useTemplateRef<HTMLElement>('toolbar')
const stuck = ref(false)
const checkStuck = () => {
  const el = toolbar.value
  if (!el) return
  const stickyTop = Number.parseFloat(getComputedStyle(el).top) || 0
  stuck.value = el.getBoundingClientRect().top <= stickyTop + 1 && window.scrollY > 0
}
useEventListener('scroll', checkStuck, { passive: true })
useEventListener('resize', checkStuck, { passive: true })
onMounted(checkStuck)
const filter = ref<'Tous' | ProjectKind>('Tous')

const filters = computed(() => {
  const list = projects.value ?? []
  const kinds = ['Web', 'iOS', 'SaaS', 'Bot'] as const
  return [
    { label: 'Tous' as const, count: list.length },
    ...kinds
      .map(k => ({ label: k, count: list.filter(p => projectKind(p.stem) === k).length }))
      .filter(f => f.count > 0)
  ]
})

const filtered = computed(() =>
  (projects.value ?? []).filter(p => filter.value === 'Tous' || projectKind(p.stem) === filter.value)
)

useSeoMeta({
  title: page.value.seo?.title || page.value.title,
  ogTitle: page.value.seo?.title || page.value.title,
  description: page.value.seo?.description || page.value.description,
  ogDescription: page.value.seo?.description || page.value.description
})
</script>

<template>
  <div v-if="page">
    <section class="pt-32 pb-12 sm:pt-44 sm:pb-16">
      <Motion
        :initial="{ opacity: 0, y: 16, filter: 'blur(6px)' }"
        :animate="{ opacity: 1, y: 0, filter: 'blur(0px)' }"
        :transition="{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }"
      >
        <h1 class="font-serif text-6xl leading-none tracking-tight text-highlighted sm:text-8xl">
          Projets<span class="text-primary">.</span>
        </h1>
        <p class="mt-6 max-w-xl text-lg text-pretty text-muted">
          {{ page.description }}
        </p>
      </Motion>
    </section>

    <!-- Barre d'outils : à plat, puis « île » vitrée quand elle se colle sous le header -->
    <div
      ref="toolbar"
      class="sticky top-18 z-20 mb-4 flex items-center justify-between gap-3 rounded-full border p-1.5 transition-[background-color,border-color,box-shadow,backdrop-filter] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] sm:top-19"
      :class="stuck
        ? 'border-default bg-default/70 shadow-lg shadow-black/5 backdrop-blur-md dark:shadow-black/30'
        : 'border-transparent bg-transparent shadow-none'"
    >
      <div class="-my-1 flex gap-1.5 overflow-x-auto py-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        <button
          v-for="f in filters"
          :key="f.label"
          type="button"
          class="shrink-0 rounded-full border px-3 py-1 text-sm transition-colors"
          :class="filter === f.label
            ? 'border-inverted bg-inverted text-inverted'
            : 'border-default text-muted hover:text-highlighted hover:border-accented'"
          @click="filter = f.label"
        >
          {{ f.label }}
          <span class="ml-0.5 font-mono text-xs opacity-60">{{ f.count }}</span>
        </button>
      </div>

      <div class="hidden shrink-0 items-center rounded-full border border-default p-0.5 sm:flex">
        <UButton
          icon="i-lucide-list"
          aria-label="Vue liste"
          size="xs"
          color="neutral"
          :variant="view === 'list' ? 'soft' : 'ghost'"
          class="rounded-full"
          @click="view = 'list'"
        />
        <UButton
          icon="i-lucide-layout-grid"
          aria-label="Vue grille"
          size="xs"
          color="neutral"
          :variant="view === 'grid' ? 'soft' : 'ghost'"
          class="rounded-full"
          @click="view = 'grid'"
        />
      </div>
    </div>

    <!-- Vue liste -->
    <ul
      v-if="view === 'list'"
      class="pb-28"
    >
      <li
        v-for="project in filtered"
        :key="project.id"
        class="border-b border-default"
      >
        <component
          :is="project.url ? 'a' : 'div'"
          v-bind="projectLink(project.url)"
          :class="{ group: project.url }"
          class="grid grid-cols-[auto_1fr_auto] items-center gap-x-4 py-6 sm:grid-cols-[auto_1fr_3rem_4rem_auto] sm:gap-x-6"
        >
          <img
            :src="`/${projectSlug(project.stem)}-square.png`"
            :alt="project.title"
            loading="lazy"
            class="size-12 rounded-xl border border-default object-cover sm:size-14 sm:rounded-2xl"
          >

          <div class="min-w-0">
            <h2 class="font-serif text-3xl leading-tight text-highlighted transition-transform duration-300 group-hover:translate-x-1 sm:text-4xl">
              {{ project.title }}
            </h2>
            <p class="mt-1 line-clamp-1 max-w-2xl text-sm text-muted">
              {{ project.description }}
            </p>
            <p class="mt-2 font-mono text-xs text-muted sm:hidden">
              {{ projectKind(project.stem) }} · {{ projectYear(project.date) }}
            </p>
          </div>

          <span class="hidden font-mono text-xs text-muted sm:block">
            {{ projectYear(project.date) }}
          </span>

          <span class="hidden font-mono text-xs text-muted sm:block">
            {{ projectKind(project.stem) }}
          </span>

          <span
            v-if="project.url"
            class="inline-flex size-10 items-center justify-center rounded-full border border-default text-muted transition-all duration-300 group-hover:border-primary group-hover:bg-primary group-hover:text-white"
          >
            <UIcon
              name="i-lucide-arrow-right"
              class="size-4"
            />
          </span>
          <span
            v-else
            class="size-10"
          />
        </component>
      </li>
    </ul>

    <!-- Vue grille -->
    <div
      v-else
      class="grid gap-x-6 gap-y-10 pt-6 pb-24 sm:grid-cols-2 lg:grid-cols-3"
    >
      <component
        :is="project.url ? 'a' : 'div'"
        v-for="project in filtered"
        :key="project.id"
        v-bind="projectLink(project.url)"
        class="block"
        :class="{ group: project.url }"
      >
        <div class="overflow-hidden rounded-xl border border-default bg-elevated">
          <img
            :src="project.image"
            :alt="project.title"
            loading="lazy"
            class="aspect-[1200/630] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
          >
        </div>
        <div class="mt-3 flex items-baseline justify-between gap-3">
          <h2 class="font-medium text-highlighted">{{ project.title }}</h2>
          <span class="shrink-0 font-mono text-xs text-muted">{{ projectKind(project.stem) }} · {{ projectYear(project.date) }}</span>
        </div>
        <p class="mt-1 text-xs text-muted">
          {{ project.url ? projectHost(project.url) : 'Bientôt disponible' }}
        </p>
      </component>
    </div>

  </div>
</template>
