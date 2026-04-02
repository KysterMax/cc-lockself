import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Clock } from "lucide-react"
import type { RoadmapStep as RoadmapStepType } from "@/content/roadmap"

const difficultyColors: Record<string, string> = {
  "Débutant": "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200",
  "Intermédiaire": "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200",
  "Avancé": "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200",
}

export function RoadmapStep({
  step,
  index,
}: {
  step: RoadmapStepType
  index: number
}) {
  return (
    <div className="relative flex gap-4">
      {/* Ligne verticale + numéro */}
      <div className="flex flex-col items-center">
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-medium text-primary-foreground">
          {index + 1}
        </div>
        <div className="w-px flex-1 bg-border" />
      </div>

      {/* Contenu */}
      <Card className="mb-6 flex-1">
        <CardContent className="p-4">
          <div className="mb-2 flex flex-wrap items-center gap-2">
            <h3 className="font-semibold">{step.title}</h3>
            <Badge className={difficultyColors[step.difficulty]} variant="outline">
              {step.difficulty}
            </Badge>
          </div>
          <p className="mb-3 text-sm text-muted-foreground">{step.description}</p>
          <div className="flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
            <span className="flex items-center gap-1">
              <Clock className="h-3 w-3" />
              {step.duration}
            </span>
            <span className="text-primary">{step.resource}</span>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
