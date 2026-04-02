# Claude Ecosystem Trainer

## Contexte du projet
Site de formation interne sur l'écosystème Claude (Anthropic).
Présenté par Tiphen, Senior Front-End Dev chez Lockself.
Audience double :
- Devs React/TypeScript qui veulent comprendre Claude Code, les Skills, les Agent Teams
- Profils non-tech (PM, ops, RH) qui veulent utiliser Claude Chat et Cowork au quotidien
Langue : français intégral (UI, contenu, commentaires).

## Objectif
Roadmap d'apprentissage interactive + présentation structurée de l'écosystème :
- Les 3 produits : Claude Chat, Claude Code, Cowork
- Les Skills : SKILL.md, invocation manuelle vs automatique, portée globale vs projet
- Les Subagents et Agent Teams (parallélisme, coordination)
- MCP (Model Context Protocol) et connecteurs
- Cas concrets par profil métier

## Stack technique
- Next.js 16 App Router (Turbopack activé par défaut)
- React 19
- TypeScript strict (pas de `any`, pas de `as unknown`)
- Tailwind CSS v4
- shadcn/ui (style : New York, couleur de base : neutral)
  - Utiliser les composants shadcn en priorité : Button, Card, Badge, Tabs,
    Accordion, Separator, Progress, Tooltip, Sheet, Dialog
  - Étendre avec `cn()` de `@/lib/utils` pour les variantes custom
- lucide-react pour les icônes (déjà inclus avec shadcn)
- next-themes pour le dark mode

## Architecture des fichiers
```
app/
├── layout.tsx                  ← root layout avec Nav + ThemeProvider
├── page.tsx                    ← Hero + vue d'ensemble des 3 produits
├── roadmap/
│   └── page.tsx                ← Roadmap interactive filtrée par profil
├── skills/
│   └── page.tsx                ← Anatomie d'un SKILL.md + exemples
├── agent-teams/
│   └── page.tsx                ← Subagents et Agent Teams
└── use-cases/
    └── page.tsx                ← Cas concrets par métier

components/
├── Nav.tsx                     ← Navigation principale avec liens actifs
├── ThemeToggle.tsx             ← Bascule dark/light mode
├── ProductCard.tsx             ← Card pour Chat / Code / Cowork
├── RoadmapTrack.tsx            ← Timeline par profil avec filtres
├── RoadmapStep.tsx             ← Étape individuelle de la roadmap
├── SkillBlock.tsx              ← Affichage annoté d'un SKILL.md
├── SkillExample.tsx            ← Exemple de skill avec code highlighted
├── AgentDiagram.tsx            ← Schéma visuel des Agent Teams
└── UseCaseCard.tsx             ← Card par profil métier

content/
├── products.ts                 ← Données des 3 produits
├── roadmap.ts                  ← Étapes par profil (3 tracks)
├── skills.ts                   ← Exemples de skills annotés
└── use-cases.ts                ← Cas concrets par métier
```

## Conventions de code

- Tous les composants en PascalCase dans `/components`
- Tout le contenu dans `/content` (TypeScript, pas de JSON brut)
- Interfaces TypeScript pour chaque structure de données dans `/content`
- `"use client"` uniquement quand nécessaire (interactivité, hooks)
- Pas de `TODO`, pas de placeholder, pas de lorem ipsum
- Commentaires en français
- Imports avec alias `@/`
- Mobile-first (Tailwind responsive : sm → md → lg)

## Contenu des pages

### / (page d'accueil)
- Hero avec titre accrocheur en français, sous-titre expliquant le but du site
- Section "Pourquoi Claude en 2026 ?" avec 2-3 stats percutantes
- 3 ProductCards côte à côte : Claude Chat / Claude Code / Cowork
  Chaque card : nom, tagline, pour qui c'est, 3 fonctionnalités clés, lien vers doc
- CTA vers /roadmap

### /roadmap
- Toggle 3 profils : Knowledge Worker / Développeur / Expert Claude Code
- Chaque profil = une timeline verticale avec des étapes
- Chaque étape : titre, description courte, durée estimée,
  badge de difficulté (Débutant / Intermédiaire / Avancé),
  ressource associée (lien ou conseil)
- Progression visuelle entre les étapes

Contenu des tracks :

**Knowledge Worker**
1. Maîtriser Claude Chat — prompts efficaces, Projects, Memory (30 min)
2. Premiers pas avec Cowork — déléguer une tâche de fichiers (1h)
3. Connecteurs MCP — brancher Gmail, Calendar, Google Drive (1h)
4. Tâches planifiées dans Cowork — automatiser des rapports (2h)
5. Plugins et marketplace — trouver et installer des plugins métier (1h)

**Développeur**
1. Claude Chat pour le code — prompts de débogage et review (30 min)
2. Installer Claude Code — setup, CLAUDE.md, premières commandes (1h)
3. Skills de base — créer sa première skill /code-review (2h)
4. MCP dev — brancher GitHub, base de données, Slack (2h)
5. Subagents — déléguer des tâches isolées (3h)
6. Agent Teams — orchestrer des agents parallèles (4h)

**Expert Claude Code**
1. CLAUDE.md avancé — hiérarchie, rules, imports @file (1h)
2. Skills avancées — context:fork, allowed-tools, dynamic context (2h)
3. Hooks — automatisations event-driven (2h)
4. Agent Teams en production — patterns de coordination (4h)
5. Déployer ses skills en plugin partageable (3h)

### /skills
- Intro : qu'est-ce qu'une skill vs une commande vs un subagent
- Composant SkillBlock : affichage annoté d'un SKILL.md
  (chaque ligne du frontmatter expliquée avec une tooltip ou annotation)
- 3 exemples concrets :
  1. `/code-review` — review automatique après chaque changement
  2. `/explain-code` — explication avec diagramme ASCII et analogie
  3. `/deploy` — déploiement avec validation étape par étape
- Section "Portée" : global (~/.claude/skills/) vs projet (.claude/skills/)
- Section "Invocation" : manuelle (slash command) vs automatique (description)

### /agent-teams
- Explication subagent vs Agent Teams
- Schéma visuel d'une équipe : 1 orchestrateur + 4 agents spécialisés
- Cas concret : feature fullstack
  - Agent frontend (composants React)
  - Agent backend (endpoints API)
  - Agent tests
  - Agent documentation
- Code exemple d'un AGENT.md

### /use-cases
- Cards par profil métier :
  1. Dev Frontend — skill /component-review sur chaque PR
  2. Dev Backend — agent qui lit les logs et crée des issues GitHub
  3. PM / Non-tech — Cowork pour générer des rapports hebdomadaires
  4. DevOps — skill de déploiement avec gate de validation
  5. Designer — skill d'analyse de maquette et génération de tokens

## Règles shadcn/ui

- Initialiser avec : `pnpm dlx shadcn@latest init`
- Style New York, base color Neutral, CSS variables activées
- Ajouter les composants au fur et à mesure avec :
  `pnpm dlx shadcn@latest add <composant>`
- Ne jamais modifier les fichiers dans `components/ui/` directement —
  créer des wrappers dans `components/` si besoin de customisation
- Dark mode géré via next-themes + classe `dark` sur le html

## Dark mode

- Configurer next-themes dans le root layout
- Tous les composants doivent fonctionner en light ET dark
- Utiliser les variables CSS de shadcn (--background, --foreground, etc.)
- ThemeToggle.tsx avec l'icône Sun/Moon de lucide-react

## Performance et bonnes pratiques

- Préférer les Server Components (pas de "use client" inutile)
- Images avec next/image si besoin
- Pas de dépendances inutiles
- Turbopack est le bundler par défaut, ne pas le désactiver