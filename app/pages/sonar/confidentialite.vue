<script setup lang="ts">
definePageMeta({ layout: 'v2' })

const title = 'Sonar – Politique de confidentialité'
const description = 'Comment l’app Sonar traite vos données : pas de compte, pas de publicité, pas de statistiques d’usage.'

useSeoMeta({
  title,
  ogTitle: title,
  description,
  ogDescription: description,
  ogImage: '/sonar.png'
})

const sections = [
  {
    title: 'En résumé',
    paragraphs: [
      'Sonar est une app non officielle pour piloter votre propre instance Dokploy. Elle communique directement avec votre serveur, sans compte, sans publicité, sans statistiques d’usage ni suivi publicitaire.',
      'Seuls deux services tiers interviennent : un relais de notifications exploité par le développeur, uniquement si vous activez les notifications, et RevenueCat, pour la vérification des achats.'
    ]
  },
  {
    title: 'Ce qui reste sur votre appareil',
    paragraphs: [
      'Votre clé API Dokploy est enregistrée dans le trousseau iOS, accessible seulement lorsque l’appareil est déverrouillé. Elle n’est ni synchronisée avec iCloud, ni sauvegardée sur un autre appareil, et n’est envoyée qu’à l’instance à laquelle elle appartient.',
      'L’adresse et le nom de vos instances, vos favoris, vos filtres et vos choix de notifications sont enregistrés dans les préférences de l’app. Ils ne contiennent aucun secret.',
      'Le contenu de vos bases de données, les logs et les variables d’environnement sont affichés depuis la mémoire vive uniquement : ils ne sont jamais écrits sur le disque ni journalisés.'
    ]
  },
  {
    title: 'Votre instance Dokploy',
    paragraphs: [
      'L’app envoie votre clé API et ses requêtes à l’adresse de l’instance que vous avez saisie, et à elle seule. Ces échanges, y compris la lecture et la modification des bases, se font directement entre votre appareil et votre serveur : le développeur n’y a pas accès.'
    ]
  },
  {
    title: 'Face ID et Touch ID',
    paragraphs: [
      'Le verrouillage est vérifié par iOS. L’app ne reçoit aucune donnée biométrique, seulement le résultat de la vérification.'
    ]
  },
  {
    title: 'Notifications',
    paragraphs: [
      'Si vous activez les notifications, l’app enregistre votre appareil auprès du relais sonar-push.amelien.dev et crée, dans votre Dokploy, un webhook pointant vers ce relais, protégé par un secret.',
      'Le relais conserve uniquement : un identifiant aléatoire, l’empreinte du secret (jamais le secret lui-même), le jeton de notification de l’appareil, son type (test ou production) et les dates de création et de dernière utilisation. Il ne reçoit jamais votre clé API, l’adresse de votre instance, votre nom ou votre e-mail.',
      'À chaque événement, Dokploy transmet au relais le nom du projet et du service, un lien vers le service et le type d’événement. Ces informations sont transmises au service de notifications d’Apple (APNs) pour afficher la notification, sans être stockées. Les messages d’erreur de Dokploy, qui peuvent contenir des secrets, ne sont pas transmis.',
      'Votre adresse IP n’est gardée qu’en mémoire, quelques minutes, pour limiter les abus. Le relais tient un journal technique minimal : le type d’événement et le résultat de l’envoi.'
    ]
  },
  {
    title: 'Achats',
    paragraphs: [
      'Sonar Pro est un achat unique, payé et encaissé par Apple. Le développeur ne reçoit aucune donnée de paiement.',
      'Les achats sont vérifiés par RevenueCat, Inc. (États-Unis), qui agit en tant que sous-traitant. RevenueCat traite un identifiant anonyme qu’il génère, l’historique d’achats et les reçus App Store, le pays et la devise de la boutique, les versions de l’app et d’iOS, la langue et l’adresse IP lors des requêtes. Aucun compte ni e-mail n’est demandé.'
    ]
  },
  {
    title: 'Ce que l’app ne fait pas',
    paragraphs: [
      'Pas de compte Sonar, pas de publicité, pas de SDK d’analyse, pas d’identifiant publicitaire, pas de suivi entre apps ou sites.',
      'L’export CSV, la copie et le partage ne se font qu’à votre initiative, avec les outils d’iOS.'
    ]
  },
  {
    title: 'Suppression de vos données',
    paragraphs: [
      'Désactiver les notifications d’une instance, ou supprimer l’instance dans l’app, supprime le webhook dans Dokploy puis l’enregistrement sur le relais. Si l’app est désinstallée, l’enregistrement est supprimé du relais dès qu’Apple signale que le jeton n’est plus valide.',
      'Supprimer l’app efface ses préférences. Selon le comportement d’iOS, des éléments du trousseau peuvent subsister après une désinstallation.'
    ]
  },
  {
    title: 'Enfants',
    paragraphs: [
      'Sonar est un outil d’administration de serveurs et ne s’adresse pas aux enfants.'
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
    name="Sonar"
    tagline="Application iOS non officielle pour piloter son instance Dokploy."
    base="/sonar"
    title="Politique de confidentialité"
    image="/sonar-square.png"
  >
    <AppDocPolicy :sections="sections" />
    <AppDocContact
      :index="String(sections.length + 1).padStart(2, '0')"
      title="Une question ?"
      subject="Sonar"
      updated="15 décembre 2026"
    >
      Pour toute question sur cette politique ou pour exercer vos droits sur vos données, écrivez-moi.
    </AppDocContact>
  </AppDocPage>
</template>
