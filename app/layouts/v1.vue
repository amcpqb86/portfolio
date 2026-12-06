<script setup lang="ts">
// Ancien layout, utilisé par les pages archivées sous /v1
import type { NavigationMenuItem } from '@nuxt/ui'

const links: NavigationMenuItem[] = [{
  label: 'Accueil',
  icon: 'i-lucide-home',
  to: '/v1'
}, {
  label: 'Projets',
  icon: 'i-lucide-folder',
  to: '/v1/projects'
}]
</script>

<template>
  <div>
    <UContainer class="sm:border-x border-default pt-10">
      <AppHeader :links="links" />
      <slot />
      <AppFooter />
    </UContainer>
  </div>
</template>
