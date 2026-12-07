<script setup lang="ts">
import type { NuxtError } from '#app'

const props = defineProps<{
  error: NuxtError
}>()

const notFound = computed(() => props.error.statusCode === 404)

const title = computed(() => notFound.value ? 'Page introuvable' : 'Une erreur est survenue')
const message = computed(() => notFound.value
  ? 'Cette page n’existe pas, ou elle a été déplacée.'
  : 'Quelque chose s’est mal passé. Réessayez dans un instant.')

useHead({
  htmlAttrs: {
    lang: 'fr'
  }
})

useSeoMeta({
  title,
  description: message,
  robots: 'noindex'
})

const goTo = (path: string) => clearError({ redirect: path })
</script>

<template>
  <UApp>
    <NuxtLayout name="v2">
      <section class="flex min-h-[80vh] flex-col justify-center pt-32 pb-20 sm:pt-40">
        <p class="mb-4 font-mono text-xs uppercase tracking-widest text-muted">
          Erreur {{ error.statusCode }}
        </p>
        <h1 class="font-serif text-5xl leading-[1.05] tracking-tight text-highlighted text-balance sm:text-7xl">
          {{ title }}<span class="text-primary">.</span>
        </h1>
        <p class="mt-6 max-w-xl text-lg text-pretty text-muted sm:text-xl">
          {{ message }}
        </p>
        <div class="mt-10 flex flex-wrap items-center gap-3">
          <UButton
            label="Retour à l’accueil"
            icon="i-lucide-arrow-left"
            color="neutral"
            variant="outline"
            size="lg"
            class="rounded-full px-5"
            @click="goTo('/')"
          />
          <UButton
            label="Voir les projets"
            trailing-icon="i-lucide-arrow-right"
            color="neutral"
            variant="link"
            size="lg"
            @click="goTo('/projects')"
          />
        </div>
      </section>
    </NuxtLayout>
  </UApp>
</template>
