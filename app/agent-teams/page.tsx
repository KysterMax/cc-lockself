import { Separator } from "@/components/ui/separator"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { AgentDiagram } from "@/components/AgentDiagram"

export const metadata = {
  title: "Agent Teams — Claude Ecosystem Trainer",
}

export default function AgentTeamsPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12">
      <h1 className="mb-2 text-3xl font-bold tracking-tight">Subagents et Agent Teams</h1>
      <p className="mb-8 text-muted-foreground">
        Les subagents sont des instances de Claude qui exécutent des tâches isolées.
        Les Agent Teams coordonnent plusieurs subagents en parallèle pour accomplir
        des tâches complexes.
      </p>

      <Separator className="mb-8" />

      {/* Différence subagent vs Agent Teams */}
      <section className="mb-12">
        <h2 className="mb-4 text-xl font-semibold">Subagent vs Agent Team</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Subagent</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">
              <ul className="space-y-2">
                <li>Un seul agent spécialisé</li>
                <li>Exécute une tâche isolée et retourne le résultat</li>
                <li>Contexte séparé (ne pollue pas la conversation)</li>
                <li>Idéal pour des tâches autonomes : recherche, tests, docs</li>
              </ul>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Agent Team</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">
              <ul className="space-y-2">
                <li>Plusieurs agents coordonnés par un orchestrateur</li>
                <li>Exécution en parallèle pour maximiser la vitesse</li>
                <li>L&apos;orchestrateur fusionne et valide les résultats</li>
                <li>Idéal pour des features fullstack multi-domaines</li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </section>

      <Separator className="mb-8" />

      {/* Schéma */}
      <section className="mb-12">
        <h2 className="mb-6 text-xl font-semibold">Architecture d&apos;une Agent Team</h2>
        <p className="mb-6 text-muted-foreground">
          Cas concret : développement d&apos;une feature fullstack avec 4 agents spécialisés.
        </p>
        <AgentDiagram />
      </section>

      <Separator className="mb-8" />

      {/* Exemple AGENT.md */}
      <section>
        <h2 className="mb-4 text-xl font-semibold">Exemple d&apos;AGENT.md</h2>
        <p className="mb-4 text-muted-foreground">
          Chaque agent spécialisé est défini par un fichier AGENT.md avec son rôle,
          ses outils autorisés et ses instructions.
        </p>
        <Card>
          <CardContent className="p-4">
            <pre className="overflow-x-auto whitespace-pre-wrap rounded-lg bg-muted p-4 font-mono text-sm leading-relaxed">
{`---
name: agent-frontend
description: Agent spécialisé dans les composants React
allowed-tools: Read, Edit, Write, Glob, Grep, Bash
---

Tu es un agent frontend spécialisé React/TypeScript.

## Responsabilités
- Créer et modifier les composants React
- Respecter le design system (shadcn/ui)
- Assurer l'accessibilité (aria, rôles)
- Utiliser Tailwind CSS avec l'approche mobile-first

## Contraintes
- Ne jamais modifier les fichiers backend
- Toujours utiliser TypeScript strict
- Tester les composants avec des props réalistes

## Output attendu
- Fichiers créés/modifiés dans components/
- Résumé des changements effectués`}
            </pre>
          </CardContent>
        </Card>
      </section>
    </div>
  )
}
