export interface Product {
  name: string
  tagline: string
  audience: string
  features: [string, string, string]
  docUrl: string
  icon: string
}

export const products: Product[] = [
  {
    name: "Claude Chat",
    tagline: "L'IA conversationnelle la plus avancée",
    audience: "Tout le monde — de l'assistant personnel au brainstorming d'équipe",
    features: [
      "Projects pour organiser le contexte par sujet",
      "Memory pour retenir vos préférences entre sessions",
      "Artefacts interactifs (code, documents, diagrammes)",
    ],
    docUrl: "https://claude.com",
    icon: "MessageSquare",
  },
  {
    name: "Claude Code",
    tagline: "L'agent de développement en ligne de commande",
    audience: "Développeurs — du junior qui apprend au senior qui accélère",
    features: [
      "Édition de code multi-fichiers avec compréhension du repo",
      "Skills personnalisables + marketplace interne d'entreprise",
      "Agent Teams pour orchestrer des tâches parallèles",
    ],
    docUrl: "https://code.claude.com/docs",
    icon: "Terminal",
  },
  {
    name: "Cowork",
    tagline: "Votre collègue IA autonome",
    audience: "Knowledge workers — PM, ops, analystes, managers",
    features: [
      "Tâches déléguées qui tournent en arrière-plan",
      "Connecteurs MCP (Gmail, Calendar, Drive, Slack)",
      "Marketplace interne de plugins partagés entre équipes",
    ],
    docUrl: "https://claude.com/cowork",
    icon: "Users",
  },
]
