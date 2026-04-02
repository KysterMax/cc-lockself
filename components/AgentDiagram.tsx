import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const agents = [
  { name: "Frontend", desc: "Composants React, styles, accessibilité", color: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200" },
  { name: "Backend", desc: "Endpoints API, validation, base de données", color: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200" },
  { name: "Tests", desc: "Tests unitaires, intégration, e2e", color: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200" },
  { name: "Documentation", desc: "README, API docs, commentaires", color: "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200" },
]

export function AgentDiagram() {
  return (
    <div className="space-y-6">
      {/* Orchestrateur */}
      <div className="flex justify-center">
        <Card className="w-full max-w-md border-2 border-primary">
          <CardHeader className="pb-2 text-center">
            <CardTitle className="text-base">Orchestrateur</CardTitle>
          </CardHeader>
          <CardContent className="text-center text-sm text-muted-foreground">
            Coordonne les agents, répartit les tâches, fusionne les résultats
          </CardContent>
        </Card>
      </div>

      {/* Flèches */}
      <div className="flex justify-center">
        <div className="grid w-full max-w-md grid-cols-4 gap-2">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="flex justify-center">
              <div className="h-8 w-px bg-border" />
            </div>
          ))}
        </div>
      </div>

      {/* Agents spécialisés */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {agents.map((agent) => (
          <Card key={agent.name}>
            <CardHeader className="pb-2">
              <Badge className={agent.color} variant="outline">
                Agent {agent.name}
              </Badge>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">{agent.desc}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
