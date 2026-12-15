// Type de projet, déduit du slug. Pour la refonte : à déplacer dans les YAML
// de `content/projects` (champ `kind`) une fois le design validé.
export type ProjectKind = 'Web' | 'iOS' | 'SaaS' | 'Bot'

const kinds: Record<string, ProjectKind> = {
  'lagoon': 'iOS',
  'starshelf': 'iOS',
  'dvdlibrary': 'iOS',
  'sonar': 'iOS',
  'layro': 'SaaS',
  'dico': 'Bot'
}

export const projectSlug = (stem: string) => stem.split('/').pop() ?? stem

export const projectKind = (stem: string): ProjectKind => kinds[projectSlug(stem)] ?? 'Web'

export const projectYear = (date: string | Date) => new Date(date).getFullYear()

// Attributs du lien d'un projet : sans URL (projet pas encore en ligne),
// la carte est rendue en <div> non cliquable (`:is="url ? 'a' : 'div'"`).
export const projectLink = (url?: string) => url
  ? { href: url, target: '_blank', rel: 'noopener' }
  : {}

export const projectHost = (url: string) => {
  try {
    return new URL(url).host.replace(/^www\./, '')
  } catch {
    return url
  }
}
