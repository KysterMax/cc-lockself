export type Difficulty = "Débutant" | "Intermédiaire" | "Avancé"

export interface RoadmapStep {
  title: string
  description: string
  duration: string
  difficulty: Difficulty
  resource: string
}

export interface RoadmapTrackData {
  id: string
  label: string
  description: string
  steps: RoadmapStep[]
}

export const roadmapTracks: RoadmapTrackData[] = [
  {
    id: "knowledge-worker",
    label: "Knowledge Worker",
    description: "Pour les profils non-tech qui veulent tirer le maximum de Claude au quotidien",
    steps: [
      {
        title: "Maîtriser Claude Chat",
        description: "Apprendre à écrire des prompts efficaces, organiser ses Projects et activer la Memory pour un contexte persistant.",
        duration: "30 min",
        difficulty: "Débutant",
        resource: "Commencer par le guide officiel Claude Chat",
      },
      {
        title: "Premiers pas avec Cowork",
        description: "Déléguer une première tâche de traitement de fichiers à Cowork et comprendre le workflow de validation.",
        duration: "1h",
        difficulty: "Débutant",
        resource: "Essayer avec un fichier CSV ou un rapport existant",
      },
      {
        title: "Connecteurs MCP",
        description: "Brancher Gmail, Google Calendar et Google Drive pour que Claude accède à vos données en temps réel.",
        duration: "1h",
        difficulty: "Intermédiaire",
        resource: "Configurer les connecteurs dans les paramètres Cowork",
      },
      {
        title: "Tâches planifiées dans Cowork",
        description: "Configurer des tâches récurrentes : rapports hebdomadaires, synthèses de mails, alertes automatiques.",
        duration: "2h",
        difficulty: "Intermédiaire",
        resource: "Utiliser le scheduler intégré de Cowork",
      },
      {
        title: "Marketplace interne Lockself",
        description: "Parcourir la marketplace interne de l'entreprise pour installer des skills et plugins partagés par les autres équipes. Comprendre comment réutiliser les automatisations existantes.",
        duration: "1h",
        difficulty: "Intermédiaire",
        resource: "Accéder à la marketplace interne depuis Cowork",
      },
    ],
  },
  {
    id: "developer",
    label: "Développeur",
    description: "Pour les devs qui veulent intégrer Claude dans leur workflow de développement",
    steps: [
      {
        title: "Claude Chat pour le code",
        description: "Utiliser Claude Chat pour le débogage, la code review et la génération de code avec des prompts structurés.",
        duration: "30 min",
        difficulty: "Débutant",
        resource: "Tester avec un bug récent de votre projet",
      },
      {
        title: "Installer Claude Code",
        description: "Setup initial, créer son premier CLAUDE.md, découvrir les commandes de base et la navigation dans le repo.",
        duration: "1h",
        difficulty: "Débutant",
        resource: "npm install -g @anthropic-ai/claude-code",
      },
      {
        title: "Skills de base",
        description: "Créer sa première skill /code-review avec un fichier SKILL.md, comprendre le frontmatter et les triggers.",
        duration: "2h",
        difficulty: "Intermédiaire",
        resource: "Partir du template de skill dans la doc officielle",
      },
      {
        title: "MCP dev",
        description: "Brancher GitHub, une base de données et Slack via le Model Context Protocol pour enrichir le contexte de Claude.",
        duration: "2h",
        difficulty: "Intermédiaire",
        resource: "Commencer par le connecteur GitHub MCP",
      },
      {
        title: "Subagents",
        description: "Déléguer des tâches isolées à des subagents spécialisés : tests, docs, refactoring.",
        duration: "3h",
        difficulty: "Avancé",
        resource: "Lire la section Subagents de la doc Claude Code",
      },
      {
        title: "Agent Teams",
        description: "Orchestrer des agents parallèles pour des features fullstack : frontend, backend, tests, documentation.",
        duration: "4h",
        difficulty: "Avancé",
        resource: "Étudier les patterns d'Agent Teams dans les exemples officiels",
      },
      {
        title: "Publier sur la marketplace interne",
        description: "Packager ses skills en plugins et les publier sur la marketplace interne Lockself pour que toute l'équipe en profite.",
        duration: "2h",
        difficulty: "Avancé",
        resource: "Suivre le guide de publication interne",
      },
    ],
  },
  {
    id: "expert",
    label: "Expert Claude Code",
    description: "Pour les développeurs expérimentés qui veulent maîtriser les fonctionnalités avancées",
    steps: [
      {
        title: "CLAUDE.md avancé",
        description: "Hiérarchie des fichiers CLAUDE.md, rules personnalisées, imports @file et organisation multi-projets.",
        duration: "1h",
        difficulty: "Intermédiaire",
        resource: "Analyser les CLAUDE.md de projets open-source populaires",
      },
      {
        title: "Skills avancées",
        description: "Maîtriser context:fork, allowed-tools, dynamic context et les skills chaînées pour des workflows complexes.",
        duration: "2h",
        difficulty: "Avancé",
        resource: "Explorer les skills avancées dans la doc",
      },
      {
        title: "Hooks",
        description: "Créer des automatisations event-driven qui se déclenchent sur des actions spécifiques de Claude Code.",
        duration: "2h",
        difficulty: "Avancé",
        resource: "Configurer un hook post-commit comme premier exercice",
      },
      {
        title: "Agent Teams en production",
        description: "Patterns de coordination avancés : gestion des conflits, rollback, monitoring et logging des agents.",
        duration: "4h",
        difficulty: "Avancé",
        resource: "Étudier les patterns de coordination dans la doc officielle",
      },
      {
        title: "Déployer sur la marketplace interne",
        description: "Packager ses skills comme plugin, les publier sur la marketplace interne Lockself, gérer le versioning et la documentation pour que les autres équipes puissent les adopter facilement.",
        duration: "3h",
        difficulty: "Avancé",
        resource: "Suivre le guide de publication et de gouvernance interne",
      },
    ],
  },
]
