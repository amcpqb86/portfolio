<script setup lang="ts">
definePageMeta({ layout: 'v2' })

const title = 'Sonar – Assistance'
const description = 'Aide et contact pour l’app Sonar : questions fréquentes et assistance par e-mail.'

useSeoMeta({
  title,
  ogTitle: title,
  description,
  ogDescription: description,
  ogImage: '/sonar.png'
})

const faq = [
  {
    label: 'Comment connecter mon instance Dokploy ?',
    content: 'Dans Dokploy, créez une clé API depuis votre profil (Settings › Profile › API/CLI). Dans Sonar, saisissez l’adresse de votre instance et cette clé : l’app teste la connexion avant de l’enregistrer. La clé est gardée dans le trousseau de votre appareil et n’est envoyée qu’à votre instance.'
  },
  {
    label: 'La connexion échoue',
    content: 'Vérifiez que l’adresse est joignable depuis votre iPhone (HTTPS, sans chemin après le domaine) et que la clé API n’a pas été supprimée dans Dokploy. Sonar indique si l’adresse est injoignable, si la clé est refusée ou si la version de Dokploy n’est pas prise en charge.'
  },
  {
    label: 'Comment activer les notifications ?',
    content: 'Activez-les depuis les réglages de l’instance. Sonar crée alors automatiquement un webhook dans votre Dokploy, relié à un petit relais qui transmet les alertes à votre iPhone. Vous choisissez les événements à recevoir : échecs de build, seuils serveur, déploiements, sauvegardes…'
  },
  {
    label: 'Je ne reçois pas de notifications',
    content: 'Vérifiez que les notifications de Sonar sont autorisées dans Réglages › Notifications, puis que le webhook créé par Sonar est toujours présent dans les notifications de votre Dokploy. Désactiver puis réactiver les notifications dans l’app recrée l’enregistrement.'
  },
  {
    label: 'Que débloque Sonar Pro ?',
    content: 'La version gratuite comprend une instance, la vue d’ensemble, les services, les logs, les actions (redéployer, redémarrer, arrêter), la lecture des bases, l’export CSV, les notifications et Face ID. Sonar Pro, en achat unique à vie, débloque plusieurs instances et l’édition des bases de données.'
  },
  {
    label: 'Comment restaurer mon achat ?',
    content: 'Ouvrez l’écran Sonar Pro et touchez « Restore Purchases », avec le même compte Apple que celui utilisé pour l’achat. Les remboursements se demandent auprès d’Apple, sur reportaproblem.apple.com.'
  },
  {
    label: 'Sonar est-il lié à Dokploy ?',
    content: 'Non. Sonar est une app indépendante et non officielle, sans lien avec le projet Dokploy. « Dokploy » est une marque de son propriétaire.'
  },
  {
    label: 'Les actions agissent-elles sur mes vrais serveurs ?',
    content: 'Oui. Redéployer, arrêter un service ou modifier une ligne en base agit directement sur votre instance. Les actions qui coupent un service ou suppriment des données demandent une confirmation, mais vous restez responsable des actions que vous lancez.'
  },
  {
    label: 'Mes données sont-elles collectées ?',
    content: 'Non. Sonar parle directement à votre serveur, sans compte, sans publicité ni statistiques. Consultez la politique de confidentialité pour le détail.'
  }
]
</script>

<template>
  <AppDocPage
    name="Sonar"
    tagline="Application iOS non officielle pour piloter son instance Dokploy."
    base="/sonar"
    title="Assistance"
    image="/sonar-square.png"
  >
    <AppDocFaq :items="faq" />
    <AppDocContact
      index="02"
      title="Une autre question ?"
      subject="Sonar"
    >
      Écrivez-moi en précisant votre modèle d’iPhone, la version de Sonar et celle de votre Dokploy. Une réponse vous sera apportée dans les meilleurs délais.
    </AppDocContact>
  </AppDocPage>
</template>
