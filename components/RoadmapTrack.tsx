"use client"

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { RoadmapStep } from "@/components/RoadmapStep"
import { roadmapTracks } from "@/content/roadmap"

export function RoadmapTrack() {
  return (
    <Tabs defaultValue="knowledge-worker" className="w-full">
      <TabsList className="mb-8 flex w-full flex-wrap justify-start gap-1">
        {roadmapTracks.map((track) => (
          <TabsTrigger key={track.id} value={track.id} className="text-sm">
            {track.label}
          </TabsTrigger>
        ))}
      </TabsList>

      {roadmapTracks.map((track) => (
        <TabsContent key={track.id} value={track.id}>
          <p className="mb-6 text-muted-foreground">{track.description}</p>
          <div className="ml-2">
            {track.steps.map((step, i) => (
              <RoadmapStep key={step.title} step={step} index={i} />
            ))}
          </div>
        </TabsContent>
      ))}
    </Tabs>
  )
}
