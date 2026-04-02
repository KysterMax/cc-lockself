import { Separator } from "@/components/ui/separator"
import { ProductCard } from "@/components/ProductCard"
import { products } from "@/content/products"
import { ArrowRight, Zap, Brain, Workflow, Store } from "lucide-react"
import { LinkButton } from "@/components/LinkButton"

export default function Home() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-12">
      {/* Hero */}
      <section className="mb-16 text-center">
        <h1 className="mb-4 text-4xl font-bold tracking-tight sm:text-5xl">
          Maîtrisez l&apos;écosystème Claude
        </h1>
        <p className="mx-auto mb-8 max-w-2xl text-lg text-muted-foreground">
          Formation interne Lockself — de Claude Chat aux Agent Teams,
          découvrez comment l&apos;IA d&apos;Anthropic transforme le quotidien des devs
          et des équipes non-tech.
        </p>
        <LinkButton href="/roadmap" size="lg">
          Commencer la roadmap <ArrowRight className="ml-2 h-4 w-4" />
        </LinkButton>
      </section>

      <Separator className="mb-16" />

      {/* Pourquoi Claude en 2026 */}
      <section className="mb-16">
        <h2 className="mb-8 text-center text-2xl font-semibold">
          Pourquoi Claude en 2026 ?
        </h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <div className="flex flex-col items-center gap-3 rounded-lg border p-6 text-center">
            <Zap className="h-8 w-8 text-primary" />
            <p className="text-2xl font-bold">1M tokens</p>
            <p className="text-sm text-muted-foreground">
              Fenêtre de contexte massive — analysez des codebases entières en une seule passe
            </p>
          </div>
          <div className="flex flex-col items-center gap-3 rounded-lg border p-6 text-center">
            <Brain className="h-8 w-8 text-primary" />
            <p className="text-2xl font-bold">Agent natif</p>
            <p className="text-sm text-muted-foreground">
              Claude Code agit directement dans votre terminal avec des outils réels
            </p>
          </div>
          <div className="flex flex-col items-center gap-3 rounded-lg border p-6 text-center">
            <Workflow className="h-8 w-8 text-primary" />
            <p className="text-2xl font-bold">MCP ouvert</p>
            <p className="text-sm text-muted-foreground">
              Protocole standard pour connecter Claude à tous vos outils métier
            </p>
          </div>
          <div className="flex flex-col items-center gap-3 rounded-lg border-2 border-primary p-6 text-center">
            <Store className="h-8 w-8 text-primary" />
            <p className="text-2xl font-bold">Marketplace</p>
            <p className="text-sm text-muted-foreground">
              Marketplace interne Lockself pour partager skills et plugins entre équipes
            </p>
          </div>
        </div>
      </section>

      <Separator className="mb-16" />

      {/* 3 produits */}
      <section className="mb-16">
        <h2 className="mb-8 text-center text-2xl font-semibold">
          Les 3 piliers de l&apos;écosystème
        </h2>
        <div className="grid gap-6 sm:grid-cols-3">
          {products.map((product) => (
            <ProductCard key={product.name} product={product} />
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="rounded-lg border bg-muted/50 p-8 text-center">
        <h2 className="mb-2 text-xl font-semibold">Prêt à commencer ?</h2>
        <p className="mb-4 text-muted-foreground">
          Choisissez votre profil et suivez la roadmap adaptée à votre rôle.
        </p>
        <LinkButton href="/roadmap">
          Voir la roadmap <ArrowRight className="ml-2 h-4 w-4" />
        </LinkButton>
      </section>
    </div>
  )
}
