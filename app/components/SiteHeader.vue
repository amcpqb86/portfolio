<script setup lang="ts">
// Header du site : posé sur la page en haut, puis « île flottante » vitrée au scroll.
// Partagé par le layout du portfolio (v2) et le layout par défaut (pages des apps).
const route = useRoute()

const links = [
  { label: 'Accueil', to: '/' },
  { label: 'Projets', to: '/projects' }
]

const isActive = (to: string) => route.path === to

// Le header se transforme en « île » dès qu'on commence à défiler
// (calculé après le montage : le serveur ne connaît pas la position du scroll)
const { y } = useWindowScroll()
const mounted = useMounted()
const scrolled = computed(() => mounted.value && y.value > 16)
</script>

<template>
  <!-- La classe v2 applique la police et la couleur primaire du portfolio,
       y compris sur les pages qui utilisent un autre layout -->
  <header
    class="v2 fixed inset-x-0 z-30 transition-[top,padding] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
    :class="scrolled ? 'top-3 px-3 sm:top-4 sm:px-6' : 'top-4 px-0 sm:top-6'"
  >
    <div
      class="mx-auto flex h-13 max-w-5xl items-center justify-between rounded-full border transition-[background-color,border-color,box-shadow,padding,backdrop-filter] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
      :class="scrolled
        ? 'border-default/70 bg-default/70 pl-5 pr-1.5 shadow-lg shadow-black/5 backdrop-blur-md dark:shadow-black/30'
        : 'border-transparent bg-transparent px-4 shadow-none sm:px-6'"
    >
      <NuxtLink
        to="/"
        class="font-serif text-lg tracking-tight text-highlighted"
      >
        Amélien Bernard
      </NuxtLink>

      <nav class="flex items-center gap-1">
        <NuxtLink
          v-for="link in links"
          :key="link.to"
          :to="link.to"
          class="relative rounded-full px-3 py-1.5 text-sm transition-colors"
          :class="isActive(link.to) ? 'text-highlighted bg-elevated' : 'text-muted hover:text-highlighted'"
        >
          {{ link.label }}
        </NuxtLink>
        <ColorModeButton />
      </nav>
    </div>
  </header>
</template>
