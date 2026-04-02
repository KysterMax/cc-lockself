import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { Info } from "lucide-react"
import type { SkillData } from "@/content/skills"

export function SkillBlock({ skill }: { skill: SkillData }) {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-3">
          <CardTitle className="font-mono text-lg">{skill.name}</CardTitle>
          <Badge variant="secondary">{skill.filename}</Badge>
        </div>
        <p className="text-sm text-muted-foreground">{skill.description}</p>
      </CardHeader>
      <CardContent>
        {/* Frontmatter annoté */}
        <div className="mb-4 rounded-lg border bg-muted/50 p-4 font-mono text-sm">
          <div className="mb-1 text-muted-foreground">---</div>
          {skill.frontmatter.map((field) => (
            <div key={field.key} className="flex items-start gap-2 py-1">
              <span>
                <span className="text-primary">{field.key}</span>
                <span className="text-muted-foreground">: </span>
                <span>{field.value}</span>
              </span>
              <Tooltip>
                <TooltipTrigger
                  className="mt-0.5 shrink-0 cursor-help"
                  aria-label={`Info sur ${field.key}`}
                >
                  <Info className="h-3.5 w-3.5 text-muted-foreground" />
                </TooltipTrigger>
                <TooltipContent side="right" className="max-w-xs font-sans">
                  {field.explanation}
                </TooltipContent>
              </Tooltip>
            </div>
          ))}
          <div className="mt-1 text-muted-foreground">---</div>
        </div>

        {/* Corps de la skill */}
        <div className="whitespace-pre-wrap rounded-lg border bg-muted/30 p-4 text-sm leading-relaxed">
          {skill.body}
        </div>
      </CardContent>
    </Card>
  )
}
