import { RoadmapTrack } from "@/components/RoadmapTrack"

export const metadata = {
  title: "Roadmap — Claude Ecosystem Trainer",
}

export default function RoadmapPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <h1 className="mb-2 text-3xl font-bold tracking-tight">Roadmap d&apos;apprentissage</h1>
      <p className="mb-8 text-muted-foreground">
        Choisissez votre profil pour découvrir un parcours adapté à votre rôle et votre niveau.
      </p>
      <RoadmapTrack />
    </div>
  )
}
