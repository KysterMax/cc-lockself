export interface UseCase {
  title: string
  role: string
  icon: string
  description: string
  workflow: string[]
  tools: string[]
}

export const useCases: UseCase[] = [
  {
    title: "Review de composants sur chaque PR",
    role: "Dev Frontend",
    icon: "Layout",
    description: "Une skill /component-review se déclenche automatiquement sur chaque pull request pour vérifier l'accessibilité, la performance et la cohérence du design system.",
    workflow: [
      "Le dev ouvre une PR avec des composants React modifiés",
      "Claude Code détecte les changements et lance /component-review",
      "La skill analyse l'accessibilité (aria, rôles, contraste)",
      "Un rapport est posté en commentaire sur la PR",
    ],
    tools: ["Claude Code", "Skill /component-review", "GitHub MCP"],
  },
  {
    title: "Agent de monitoring des logs",
    role: "Dev Backend",
    icon: "Server",
    description: "Un agent lit les logs d'erreur en continu, identifie les patterns récurrents et crée automatiquement des issues GitHub avec le contexte nécessaire.",
    workflow: [
      "L'agent monitore les logs d'erreur via un connecteur MCP",
      "Il détecte un pattern d'erreurs récurrentes",
      "Il analyse le stack trace et identifie la cause probable",
      "Il crée une issue GitHub avec le contexte et une suggestion de fix",
    ],
    tools: ["Claude Code", "Agent Teams", "GitHub MCP", "Logs MCP"],
  },
  {
    title: "Rapports hebdomadaires automatiques",
    role: "PM / Non-tech",
    icon: "BarChart3",
    description: "Cowork génère chaque lundi un rapport de synthèse à partir des emails, du calendrier et des documents partagés de la semaine précédente.",
    workflow: [
      "Le PM configure une tâche planifiée dans Cowork",
      "Chaque lundi, Cowork lit les mails et le calendrier de la semaine",
      "Il synthétise les points clés, décisions et actions",
      "Le rapport est envoyé par mail et archivé dans Drive",
    ],
    tools: ["Cowork", "Gmail MCP", "Calendar MCP", "Drive MCP"],
  },
  {
    title: "Déploiement avec gate de validation",
    role: "DevOps",
    icon: "Rocket",
    description: "Une skill de déploiement vérifie chaque étape (tests, build, staging) avec des gates de validation avant de passer à la production.",
    workflow: [
      "Le DevOps lance /deploy depuis Claude Code",
      "La skill vérifie les tests et le build",
      "Elle déploie en staging et attend la validation",
      "Après confirmation, elle déploie en production et vérifie le health check",
    ],
    tools: ["Claude Code", "Skill /deploy", "CI/CD MCP"],
  },
  {
    title: "Marketplace interne de skills",
    role: "Tech Lead / Tous",
    icon: "Store",
    description: "La marketplace interne Lockself permet à chaque équipe de publier ses skills et plugins. Les autres équipes les installent en un clic, évitant de réinventer les mêmes automatisations.",
    workflow: [
      "Un dev crée une skill utile (ex: /code-review, /deploy)",
      "Il la package en plugin et la publie sur la marketplace interne",
      "Les autres équipes la découvrent et l'installent dans leurs projets",
      "Le versioning et les reviews garantissent la qualité",
    ],
    tools: ["Claude Code", "Marketplace interne", "Skills globales"],
  },
  {
    title: "Analyse de maquette et tokens design",
    role: "Designer",
    icon: "Palette",
    description: "Une skill analyse les maquettes Figma exportées et génère automatiquement les design tokens (couleurs, typographies, espacements) au format CSS/Tailwind.",
    workflow: [
      "Le designer exporte sa maquette depuis Figma en image",
      "Il lance /analyze-design dans Claude Code",
      "La skill extrait les couleurs, polices et espacements",
      "Elle génère un fichier de design tokens prêt à intégrer",
    ],
    tools: ["Claude Code", "Skill /analyze-design", "Figma MCP"],
  },
]
