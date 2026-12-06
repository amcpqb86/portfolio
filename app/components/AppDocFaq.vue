<script setup lang="ts">
// Questions fréquentes, dans le style des listes du portfolio
defineProps<{
  items: { label: string, content: string }[]
}>()
</script>

<template>
  <section class="mb-20">
    <p class="mb-2 font-mono text-xs uppercase tracking-widest text-muted">
      01 — FAQ
    </p>
    <h2 class="mb-8 font-serif text-3xl text-highlighted sm:text-4xl">
      Questions fréquentes
    </h2>
    <UAccordion
      :items="items"
      type="multiple"
      trailing-icon="i-lucide-plus"
      class="border-t border-default"
      :ui="{
        item: 'border-default',
        trigger: 'group/trigger py-5 gap-4 text-base sm:text-lg text-highlighted hover:text-primary transition-colors cursor-pointer',
        label: 'text-left text-pretty',
        trailingIcon: 'size-5 text-muted group-data-[state=open]:rotate-45 transition-transform duration-300',
        body: 'pb-6 pr-10 text-muted leading-relaxed text-pretty'
      }"
    />
  </section>
</template>
