<script setup lang="ts">
// Ancienne version de l'accueil, conservée sur /v1
definePageMeta({ layout: 'v1' })

const { data: page } = await useAsyncData('index', () => {
  return queryCollection('index').first()
})
if (!page.value) {
  throw createError({
    statusCode: 404,
    statusMessage: 'Page introuvable',
    fatal: true
  })
}

useSeoMeta({
  title: page.value?.seo.title || page.value?.title,
  ogTitle: page.value?.seo.title || page.value?.title,
  description: page.value?.seo.description || page.value?.description,
  ogDescription: page.value?.seo.description || page.value?.description,
  robots: 'noindex, nofollow'
})
</script>

<template>
  <UPage v-if="page">
    <LandingHero :page />
    <LandingWorkExperience :page class="mb-16"/>
  </UPage>
</template>
