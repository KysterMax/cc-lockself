import { Separator } from "@/components/ui/separator"
import { SkillBlock } from "@/components/SkillBlock"
import { skills } from "@/content/skills"

export const metadata = {
  title: "Skills — Claude Ecosystem Trainer",
}

export default function SkillsPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <h1 className="mb-2 text-3xl font-bold tracking-tight">Skills</h1>
      <p className="mb-8 text-muted-foreground">
        Les Skills sont des fichiers Markdown qui donnent des capacités spécialisées à Claude Code.
        Elles se distinguent des commandes simples et des subagents par leur format structuré
        et leur capacité à être déclenchées automatiquement.
      </p>

      <Separator className="mb-8" />

      {/* Exemples de skills */}
      <section className="mb-12">
        <h2 className="mb-6 text-xl font-semibold">Exemples concrets</h2>
        <div className="space-y-6">
          {skills.map((skill) => (
            <SkillBlock key={skill.name} skill={skill} />
          ))}
        </div>
      </section>

      <Separator className="mb-8" />

      {/* Portée */}
      <section className="mb-12">
        <h2 className="mb-4 text-xl font-semibold">Portée des Skills</h2>
        <div className="grid gap-4 sm:grid-cols-3">
          <div className="rounded-lg border p-4">
            <h3 className="mb-2 font-mono text-sm font-semibold">.claude/skills/</h3>
            <p className="text-sm text-muted-foreground">
              <strong>Portée projet</strong> — disponible uniquement dans ce repo.
              Idéal pour des skills spécifiques au projet comme /deploy ou /code-review
              avec des règles métier.
            </p>
          </div>
          <div className="rounded-lg border p-4">
            <h3 className="mb-2 font-mono text-sm font-semibold">~/.claude/skills/</h3>
            <p className="text-sm text-muted-foreground">
              <strong>Portée globale</strong> — disponible dans tous vos projets.
              Idéal pour des skills personnelles comme /explain-code ou des utilitaires
              que vous utilisez partout.
            </p>
          </div>
          <div className="rounded-lg border-2 border-primary p-4">
            <h3 className="mb-2 text-sm font-semibold">Marketplace interne Lockself</h3>
            <p className="text-sm text-muted-foreground">
              <strong>Portée entreprise</strong> — skills partagées entre toutes les équipes.
              Publiez vos skills pour que les collègues les installent en un clic.
              Versioning, documentation et gouvernance intégrés.
            </p>
          </div>
        </div>
      </section>

      <Separator className="mb-8" />

      {/* Marketplace interne */}
      <section className="mb-12">
        <h2 className="mb-4 text-xl font-semibold">Marketplace interne Lockself</h2>
        <div className="rounded-lg border-2 border-primary bg-primary/5 p-6">
          <p className="mb-4 text-sm text-muted-foreground">
            La marketplace interne permet à chaque équipe de partager ses skills et plugins
            avec toute l&apos;entreprise. C&apos;est le levier principal pour capitaliser
            sur les automatisations et éviter de réinventer la roue.
          </p>
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="space-y-1">
              <h4 className="text-sm font-medium">Publier</h4>
              <p className="text-xs text-muted-foreground">
                Packagez votre skill comme plugin, ajoutez une doc et publiez-la
                sur la marketplace interne en une commande.
              </p>
            </div>
            <div className="space-y-1">
              <h4 className="text-sm font-medium">Découvrir</h4>
              <p className="text-xs text-muted-foreground">
                Parcourez les skills publiées par les autres équipes (frontend, backend,
                DevOps, PM) et installez-les dans votre projet.
              </p>
            </div>
            <div className="space-y-1">
              <h4 className="text-sm font-medium">Gouverner</h4>
              <p className="text-xs text-muted-foreground">
                Versioning sémantique, reviews par les pairs, et contrôle d&apos;accès
                pour garantir la qualité des skills partagées.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Separator className="mb-8" />

      {/* Invocation */}
      <section>
        <h2 className="mb-4 text-xl font-semibold">Modes d&apos;invocation</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-lg border p-4">
            <h3 className="mb-2 text-sm font-semibold">Invocation manuelle</h3>
            <p className="mb-2 text-sm text-muted-foreground">
              L&apos;utilisateur tape la slash command explicitement dans Claude Code.
            </p>
            <code className="rounded bg-muted px-2 py-1 text-sm">/code-review</code>
          </div>
          <div className="rounded-lg border p-4">
            <h3 className="mb-2 text-sm font-semibold">Invocation automatique</h3>
            <p className="mb-2 text-sm text-muted-foreground">
              Claude déclenche la skill quand le contexte correspond à la description
              du frontmatter.
            </p>
            <code className="rounded bg-muted px-2 py-1 text-sm">
              description: &quot;Analyse le code modifié...&quot;
            </code>
          </div>
        </div>
      </section>
    </div>
  )
}
