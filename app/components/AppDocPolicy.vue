<script setup lang="ts">
// Sections numérotées d'une politique de confidentialité
defineProps<{
  sections: { title: string, paragraphs: string[] }[]
}>()

const pad = (n: number) => String(n).padStart(2, '0')
</script>

<template>
  <ol class="mb-20 border-t border-default">
    <li
      v-for="(section, index) in sections"
      :key="section.title"
      class="grid gap-3 border-b border-default py-8 sm:grid-cols-[4rem_1fr] sm:gap-6"
    >
      <p class="font-mono text-xs text-muted sm:pt-2">
        {{ pad(index + 1) }}
      </p>
      <div class="space-y-3">
        <h2 class="font-serif text-2xl text-highlighted">
          {{ section.title }}
        </h2>
        <p
          v-for="(paragraph, i) in section.paragraphs"
          :key="i"
          class="leading-relaxed text-pretty text-muted"
        >
          {{ paragraph }}
        </p>
      </div>
    </li>
  </ol>
</template>
