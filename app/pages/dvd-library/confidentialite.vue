<script setup lang="ts">
definePageMeta({ layout: 'v2' })

const title = 'DVD Library – Politique de confidentialité'
const description = 'Comment l’app DVD Library traite vos données : aucune collecte, aucun suivi.'

useSeoMeta({
  title,
  ogTitle: title,
  description,
  ogDescription: description
})

const sections = [
  {
    title: 'En résumé',
    paragraphs: [
      'DVD Library ne collecte aucune donnée personnelle. L’app ne contient ni publicité, ni outil de mesure d’audience, ni suivi, et ne nécessite aucun compte.'
    ]
  },
  {
    title: 'Votre collection',
    paragraphs: [
      'Les disques que vous ajoutez, ainsi que vos favoris, notes et informations d’achat (prix, date, lieu), sont enregistrés uniquement sur votre appareil.',
      'Si iCloud est activé sur votre appareil, ces données sont synchronisées entre vos appareils via votre compte iCloud privé (CloudKit). Elles sont stockées par Apple dans votre espace iCloud personnel : le développeur n’y a pas accès.'
    ]
  },
  {
    title: 'Appareil photo',
    paragraphs: [
      'L’appareil photo sert uniquement à lire le code-barres des boîtiers. L’analyse se fait sur votre appareil : aucune image n’est enregistrée ni envoyée.'
    ]
  },
  {
    title: 'Recherche de disques',
    paragraphs: [
      'Pour trouver un disque, le titre saisi ou le code EAN scanné est envoyé au service mybluray.fr, qui renvoie les informations du catalogue (titre, jaquette, synopsis, prix). Les jaquettes sont téléchargées depuis les serveurs d’images de ce catalogue.',
      'Ces requêtes ne contiennent aucun identifiant personnel. Comme toute connexion internet, elles transmettent votre adresse IP au service contacté.'
    ]
  },
  {
    title: 'Enfants',
    paragraphs: [
      'L’app ne collecte aucune donnée, y compris auprès des enfants.'
    ]
  },
  {
    title: 'Suppression de vos données',
    paragraphs: [
      'Vous pouvez supprimer un disque à tout moment depuis l’app. Supprimer l’app efface les données de l’appareil ; les données synchronisées se gèrent depuis les réglages iCloud de votre appareil.'
    ]
  },
  {
    title: 'Modifications',
    paragraphs: [
      'Cette politique peut évoluer avec l’app. Toute modification sera publiée sur cette page.'
    ]
  }
]
</script>

<template>
  <AppDocPage
    name="DVD Library"
    tagline="Application iOS de gestion de collection de DVD et Blu-ray."
    base="/dvd-library"
    title="Politique de confidentialité"
    image="/dvdlibrary-square.png"
  >
    <AppDocPolicy :sections="sections" />
    <AppDocContact
      :index="String(sections.length + 1).padStart(2, '0')"
      title="Une question ?"
      subject="DVD Library"
      updated="14 octobre 2026"
    >
      Pour toute question sur cette politique, écrivez-moi.
    </AppDocContact>
  </AppDocPage>
</template>
