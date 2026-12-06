<script setup lang="ts">
// Layout du portfolio (accueil et projets).
const { footer } = useAppConfig()
</script>

<template>
  <div class="v2 relative min-h-screen bg-default">
    <!-- Grain léger pour donner de la matière au fond -->
    <div
      aria-hidden="true"
      class="pointer-events-none fixed inset-0 z-0 opacity-[0.035] dark:opacity-[0.06] mix-blend-multiply dark:mix-blend-screen"
      style="background-image: url(&quot;data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E&quot;)"
    />

    <SiteHeader />

    <main class="relative z-10 mx-auto max-w-5xl px-4 sm:px-6">
      <slot />
    </main>

    <footer class="relative z-10 border-t border-default">
      <div class="mx-auto flex max-w-5xl flex-col gap-4 px-4 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <p class="text-xs text-muted">
          {{ footer.credits }}
        </p>
        <div class="flex items-center gap-1">
          <UButton
            v-for="(link, index) of footer.links"
            :key="index"
            v-bind="{ size: 'sm', color: 'neutral', variant: 'ghost', ...link }"
          />
        </div>
      </div>
    </footer>
  </div>
</template>

