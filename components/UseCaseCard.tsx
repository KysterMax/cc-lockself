import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Layout, Server, BarChart3, Rocket, Palette, Store } from "lucide-react"
import type { UseCase } from "@/content/use-cases"

const iconMap = {
  Layout,
  Server,
  BarChart3,
  Rocket,
  Palette,
  Store,
}

export function UseCaseCard({ useCase }: { useCase: UseCase }) {
  const Icon = iconMap[useCase.icon as keyof typeof iconMap]

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10">
            <Icon className="h-4 w-4 text-primary" />
          </div>
          <div>
            <CardTitle className="text-base">{useCase.title}</CardTitle>
            <Badge variant="secondary" className="mt-1 text-xs">
              {useCase.role}
            </Badge>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="text-sm text-muted-foreground">{useCase.description}</p>

        <div>
          <h4 className="mb-2 text-sm font-medium">Workflow</h4>
          <ol className="space-y-1 text-sm text-muted-foreground">
            {useCase.workflow.map((step, i) => (
              <li key={i} className="flex gap-2">
                <span className="shrink-0 font-mono text-xs text-primary">{i + 1}.</span>
                {step}
              </li>
            ))}
          </ol>
        </div>

        <div className="flex flex-wrap gap-1">
          {useCase.tools.map((tool) => (
            <Badge key={tool} variant="outline" className="text-xs">
              {tool}
            </Badge>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
