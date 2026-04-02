export interface SkillField {
  key: string
  value: string
  explanation: string
}

export interface SkillData {
  name: string
  filename: string
  description: string
  frontmatter: SkillField[]
  body: string
  category: "review" | "explanation" | "deployment"
}

export const skills: SkillData[] = [
  {
    name: "/code-review",
    filename: "code-review.md",
    description: "Review automatique après chaque changement de code",
    category: "review",
    frontmatter: [
      {
        key: "name",
        value: "code-review",
        explanation: "Identifiant unique de la skill, utilisé comme slash command",
      },
      {
        key: "description",
        value: "Analyse le code modifié et fournit une review détaillée avec suggestions",
        explanation: "Description utilisée pour l'invocation automatique — Claude déclenche la skill quand le contexte correspond",
      },
      {
        key: "allowed-tools",
        value: "Read, Grep, Glob",
        explanation: "Restreint les outils disponibles pour cette skill — ici, lecture seule pour la sécurité",
      },
    ],
    body: `Analyse les fichiers modifiés dans le diff actuel.

Pour chaque fichier :
1. Vérifie les bonnes pratiques TypeScript (pas de any, pas de as unknown)
2. Vérifie la cohérence avec le CLAUDE.md du projet
3. Identifie les problèmes de performance potentiels
4. Suggère des améliorations concrètes

Format de sortie :
- ✅ Ce qui est bien fait
- ⚠️ Points d'attention
- 🔧 Suggestions d'amélioration`,
  },
  {
    name: "/explain-code",
    filename: "explain-code.md",
    description: "Explication pédagogique avec diagramme ASCII et analogie",
    category: "explanation",
    frontmatter: [
      {
        key: "name",
        value: "explain-code",
        explanation: "Nom de la slash command — l'utilisateur tape /explain-code dans Claude Code",
      },
      {
        key: "description",
        value: "Explique un fichier ou une fonction avec un diagramme ASCII et une analogie du monde réel",
        explanation: "Permet l'invocation automatique quand l'utilisateur demande une explication",
      },
      {
        key: "context",
        value: "fork",
        explanation: "Exécute la skill dans un contexte séparé pour ne pas polluer la conversation principale",
      },
    ],
    body: `Lis le fichier ou la fonction demandée.

Produis une explication en 3 parties :

**1. Résumé en une phrase**
Une phrase simple qui dit ce que fait le code.

**2. Diagramme ASCII**
Un schéma visuel du flux de données ou de l'architecture.

**3. Analogie**
Une analogie du monde réel pour rendre le concept accessible
à quelqu'un qui ne connaît pas le domaine technique.`,
  },
  {
    name: "/deploy",
    filename: "deploy.md",
    description: "Déploiement avec validation étape par étape",
    category: "deployment",
    frontmatter: [
      {
        key: "name",
        value: "deploy",
        explanation: "Slash command pour lancer le processus de déploiement",
      },
      {
        key: "description",
        value: "Déploie l'application avec des gates de validation à chaque étape",
        explanation: "Ne se déclenche jamais automatiquement — déploiement uniquement sur commande explicite",
      },
      {
        key: "allowed-tools",
        value: "Read, Bash, Grep, Glob",
        explanation: "Accès au terminal nécessaire pour exécuter les commandes de build et déploiement",
      },
    ],
    body: `Processus de déploiement en 5 étapes avec validation :

**Étape 1 — Vérification pré-déploiement**
- Vérifier que la branche est à jour avec main
- Vérifier qu'il n'y a pas de changements non commités

**Étape 2 — Tests**
- Lancer la suite de tests complète
- Arrêter si un test échoue

**Étape 3 — Build**
- Lancer le build de production
- Vérifier la taille du bundle

**Étape 4 — Confirmation**
- Afficher un résumé des changements à déployer
- Demander confirmation explicite à l'utilisateur

**Étape 5 — Déploiement**
- Exécuter le déploiement
- Vérifier que l'application répond correctement`,
  },
]
