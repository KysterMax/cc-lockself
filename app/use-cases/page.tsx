import { UseCaseCard } from "@/components/UseCaseCard"
import { useCases } from "@/content/use-cases"

export const metadata = {
  title: "Cas d'usage — Claude Ecosystem Trainer",
}

export default function UseCasesPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12">
      <h1 className="mb-2 text-3xl font-bold tracking-tight">Cas d&apos;usage par métier</h1>
      <p className="mb-8 text-muted-foreground">
        Des exemples concrets d&apos;utilisation de l&apos;écosystème Claude adaptés à chaque profil métier.
      </p>
      <div className="grid gap-6 sm:grid-cols-2">
        {useCases.map((useCase) => (
          <UseCaseCard key={useCase.title} useCase={useCase} />
        ))}
      </div>
    </div>
  )
}
