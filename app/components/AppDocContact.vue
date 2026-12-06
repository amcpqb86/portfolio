<script setup lang="ts">
// Bloc de contact par e-mail (même lien animé que la page d'accueil)
const props = defineProps<{
  /** Numéro de section, ex. « 02 » */
  index: string
  title: string
  /** Objet de l'e-mail */
  subject?: string
  /** Date de dernière mise à jour, affichée sous le bloc */
  updated?: string
}>()

const { global } = useAppConfig()
const href = computed(() => `mailto:${global.email}${props.subject ? `?subject=${encodeURIComponent(props.subject)}` : ''}`)
</script>

<template>
  <section>
    <p class="mb-2 font-mono text-xs uppercase tracking-widest text-muted">
      {{ index }} — Contact
    </p>
    <h2 class="font-serif text-3xl text-highlighted sm:text-4xl">
      {{ title }}
    </h2>
    <p
      v-if="$slots.default"
      class="mt-4 max-w-2xl leading-relaxed text-pretty text-muted"
    >
      <slot />
    </p>
    <a
      :href="href"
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
    <p
      v-if="updated"
      class="mt-16 font-mono text-xs text-dimmed"
    >
      Dernière mise à jour : {{ updated }}
    </p>
  </section>
</template>
