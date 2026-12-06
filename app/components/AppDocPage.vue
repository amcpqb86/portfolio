<script setup lang="ts">
// Gabarit commun des pages d'assistance et de confidentialité des apps iOS,
// aligné sur le style du portfolio (layout v2).
const props = defineProps<{
  /** Nom de l'app, ex. « Starshelf » */
  name: string
  /** Courte présentation de l'app */
  tagline: string
  /** Préfixe des routes de l'app, ex. « /starshelf » */
  base: string
  /** Titre de la page */
  title: string
  /** Icône carrée de l'app (sinon une icône générique) */
  image?: string
  /** Icône de secours quand il n'y a pas d'image */
  icon?: string
}>()

const route = useRoute()

const tabs = computed(() => [
  { label: 'Assistance', to: `${props.base}/assistance` },
  { label: 'Confidentialité', to: `${props.base}/confidentialite` }
])

const reveal = (delay = 0) => ({
  initial: { opacity: 0, y: 16, filter: 'blur(6px)' },
  animate: { opacity: 1, y: 0, filter: 'blur(0px)' },
  transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] as const }
})
</script>

<template>
  <div class="pt-32 pb-28 sm:pt-40">
    <header class="mb-14 sm:mb-20">
      <Motion
        v-bind="reveal(0)"
        class="mb-8 flex items-center gap-4"
      >
        <img
          v-if="image"
          :src="image"
          :alt="name"
          class="size-14 rounded-2xl border border-default object-cover"
        >
        <span
          v-else
          class="inline-flex size-14 items-center justify-center rounded-2xl border border-default bg-elevated text-highlighted"
        >
          <UIcon
            :name="icon ?? 'i-lucide-smartphone'"
            class="size-6"
          />
        </span>
        <div>
          <p class="text-lg font-medium text-highlighted">
            {{ name }}
          </p>
          <p class="font-mono text-xs text-muted">
            App iOS
          </p>
        </div>
      </Motion>

      <Motion
        as="h1"
        v-bind="reveal(0.1)"
        class="font-serif text-5xl leading-[1.05] tracking-tight text-highlighted text-balance sm:text-7xl"
      >
        {{ title }}<span class="text-primary">.</span>
      </Motion>

      <Motion
        as="p"
        v-bind="reveal(0.2)"
        class="mt-6 max-w-2xl text-lg text-pretty text-muted sm:text-xl"
      >
        {{ tagline }}
      </Motion>

      <Motion
        v-bind="reveal(0.3)"
        class="mt-10 flex flex-wrap items-center gap-3"
      >
        <nav class="inline-flex items-center gap-1 rounded-full border border-default p-1">
          <NuxtLink
            v-for="tab in tabs"
            :key="tab.to"
            :to="tab.to"
            class="rounded-full px-4 py-1.5 text-sm transition-colors"
            :class="route.path === tab.to ? 'bg-elevated text-highlighted' : 'text-muted hover:text-highlighted'"
          >
            {{ tab.label }}
          </NuxtLink>
        </nav>
        <slot name="actions" />
      </Motion>
    </header>

    <div class="max-w-3xl">
      <slot />
    </div>
  </div>
</template>
