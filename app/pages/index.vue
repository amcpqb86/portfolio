<script setup lang="ts">
definePageMeta({ layout: 'v2' })

const { data: page } = await useAsyncData('index', () => queryCollection('index').first())
if (!page.value) {
  throw createError({ statusCode: 404, statusMessage: 'Page introuvable', fatal: true })
}

const { data: projects } = await useAsyncData('v2-projects', () =>
  queryCollection('projects').order('date', 'DESC').all()
)

const { global, footer } = useAppConfig()

// Employeur affiché dans le titre : la maison mère si elle existe (DimoMaint), sinon l'entreprise
const current = computed(() => {
  const exp = page.value?.experience.items[0] as { company: { name: string, url: string, color?: string }, parent?: { name: string, url: string, color?: string } } | undefined
  return exp?.parent ?? exp?.company
})
const featured = computed(() => (projects.value ?? []).slice(0, 4))

const reveal = (delay = 0) => ({
  initial: { opacity: 0, y: 16, filter: 'blur(6px)' },
  animate: { opacity: 1, y: 0, filter: 'blur(0px)' },
  transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }
})

const inView = (delay = 0) => ({
  initial: { opacity: 0, y: 16 },
  whileInView: { opacity: 1, y: 0 },
  inViewOptions: { once: true, margin: '-60px' },
  transition: { duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }
})

useSeoMeta({
  title: page.value.seo.title || page.value.title,
  ogTitle: page.value.seo.title || page.value.title,
  description: page.value.seo.description || page.value.description,
  ogDescription: page.value.seo.description || page.value.description
})
</script>

<template>
  <div v-if="page">
    <!-- HERO -->
    <section class="pt-32 pb-20 sm:pt-44 sm:pb-28">
      <Motion v-bind="reveal(0)">
        <UAvatar
          :src="global.picture?.light"
          :alt="global.picture?.alt"
          size="3xl"
          class="mb-8 ring-1 ring-default"
        />
      </Motion>

      <Motion
        as="h1"
        v-bind="reveal(0.1)"
        class="font-serif text-6xl leading-[0.95] tracking-tight text-highlighted sm:text-8xl lg:text-[7rem]"
      >
        Amélien Bernard
      </Motion>

      <Motion
        as="p"
        v-bind="reveal(0.2)"
        class="mt-8 max-w-2xl text-xl text-pretty text-muted sm:text-2xl"
      >
        Développeur full-stack<template v-if="current">
          chez <a
            :href="current.url"
            :style="{ color: current.color }"
            target="_blank"
            rel="noopener"
            class="font-medium underline decoration-default underline-offset-4 hover:decoration-current"
          >{{ current.name }}</a></template>.
        À côté, je construis des apps web et iOS pour apprendre et tester des idées.
      </Motion>

      <Motion
        v-bind="reveal(0.3)"
        class="mt-10 flex flex-wrap items-center gap-3"
      >
        <UButton
          to="/projects"
          label="Voir les projets"
          trailing-icon="i-lucide-arrow-right"
          color="neutral"
          variant="outline"
          size="lg"
          class="rounded-full px-5"
        />
        <div class="flex items-center gap-1 sm:ml-2">
          <UButton
            v-for="(link, index) of footer.links"
            :key="index"
            v-bind="{ size: 'md', color: 'neutral', variant: 'ghost', ...link }"
          />
        </div>
      </Motion>

    </section>

    <!-- SÉLECTION -->
    <section class="pb-24">
      <div class="mb-8 flex items-end justify-between gap-4">
        <div>
          <p class="mb-2 font-mono text-xs uppercase tracking-widest text-muted">
            01 — Sélection
          </p>
          <h2 class="font-serif text-4xl text-highlighted sm:text-5xl">
            Projets récents
          </h2>
        </div>
        <UButton
          to="/projects"
          label="Tout voir"
          trailing-icon="i-lucide-arrow-up-right"
          color="neutral"
          variant="link"
          class="shrink-0"
        />
      </div>

      <div class="grid gap-x-6 gap-y-10 sm:grid-cols-2">
        <Motion
          v-for="(project, index) in featured"
          :key="project.id"
          v-bind="inView((index % 2) * 0.1)"
        >
          <component
            :is="project.url ? 'a' : 'div'"
            v-bind="projectLink(project.url)"
            class="block"
            :class="{ group: project.url }"
          >
            <div class="relative overflow-hidden rounded-2xl border border-default bg-elevated">
              <img
                :src="project.image"
                :alt="project.title"
                loading="lazy"
                class="aspect-[1200/630] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
              >
              <span
                v-if="project.url"
                class="absolute right-3 top-3 inline-flex size-9 items-center justify-center rounded-full bg-default/90 text-highlighted opacity-0 shadow-sm backdrop-blur transition-all duration-300 group-hover:opacity-100 group-hover:rotate-0 -rotate-45"
              >
                <UIcon
                  name="i-lucide-arrow-up-right"
                  class="size-4"
                />
              </span>
            </div>
            <div class="mt-4 flex items-baseline justify-between gap-4">
              <h3 class="text-lg font-medium text-highlighted">
                {{ project.title }}
              </h3>
              <p class="shrink-0 font-mono text-xs text-muted">
                {{ projectKind(project.stem) }} · {{ projectYear(project.date) }}
              </p>
            </div>
            <p class="mt-1 line-clamp-2 text-sm text-muted">
              {{ project.description }}
            </p>
          </component>
        </Motion>
      </div>
    </section>

    <!-- PARCOURS -->
    <section class="pb-24">
      <p class="mb-2 font-mono text-xs uppercase tracking-widest text-muted">
        02 — Parcours
      </p>
      <h2 class="mb-8 font-serif text-4xl text-highlighted sm:text-5xl">
        {{ page.experience.title }}
      </h2>

      <ol class="border-t border-default">
        <Motion
          v-for="(exp, i) in page.experience.items"
          :key="i"
          as="li"
          v-bind="inView(i * 0.08)"
          class="grid gap-1 border-b border-default py-6 sm:grid-cols-[14rem_1fr_auto] sm:items-baseline sm:gap-6"
        >
          <p class="font-mono text-xs text-muted">
            {{ exp.date }}
          </p>
          <div>
            <p class="text-lg text-highlighted">
              <a
                :href="exp.company.url"
                target="_blank"
                rel="noopener"
                class="font-medium underline-offset-4 hover:underline"
                :style="{ color: exp.company.color }"
              >{{ exp.company.name }}</a>
              <template v-if="exp.parent">
                <span class="mx-1.5 font-serif italic text-muted">by</span>
                <a
                  :href="exp.parent.url"
                  target="_blank"
                  rel="noopener"
                  class="underline-offset-4 hover:underline"
                  :style="{ color: exp.parent.color }"
                >{{ exp.parent.name }}</a>
              </template>
            </p>
            <p class="text-sm text-muted">
              {{ exp.position.replace(/\s+chez$/i, '') }}
            </p>
          </div>
          <span
            v-if="i === 0"
            class="hidden rounded-full bg-primary/10 px-2.5 py-0.5 text-xs text-primary sm:inline"
          >
            Actuel
          </span>
        </Motion>
      </ol>
    </section>

    <!-- CONTACT -->
    <section class="pb-28">
      <Motion v-bind="inView()">
        <p class="mb-2 font-mono text-xs uppercase tracking-widest text-muted">
          03 — Contact
        </p>
        <h2 class="font-serif text-4xl text-highlighted sm:text-5xl">
          Me trouver
        </h2>
        <a
          :href="`mailto:${global.email}`"
          class="group mt-6 inline-flex items-center gap-3 text-xl text-highlighted sm:text-2xl"
        >
          <span class="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-left-bottom bg-no-repeat pb-1 transition-[background-size] duration-500 group-hover:bg-[length:100%_1px]">
            {{ global.email }}
          </span>
          <UIcon
            name="i-lucide-arrow-right"
            class="size-5 transition-transform group-hover:translate-x-1"
          />
        </a>
      </Motion>
    </section>
  </div>
</template>
