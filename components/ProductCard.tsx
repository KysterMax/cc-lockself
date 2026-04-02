"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { buttonVariants } from "@/components/ui/button"
import { MessageSquare, Terminal, Users, ExternalLink } from "lucide-react"
import type { Product } from "@/content/products"

const iconMap = {
  MessageSquare,
  Terminal,
  Users,
}

export function ProductCard({ product }: { product: Product }) {
  const Icon = iconMap[product.icon as keyof typeof iconMap]

  return (
    <Card className="flex flex-col">
      <CardHeader>
        <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
          <Icon className="h-5 w-5 text-primary" />
        </div>
        <CardTitle className="text-lg">{product.name}</CardTitle>
        <CardDescription>{product.tagline}</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-1 flex-col gap-4">
        <p className="rounded-md bg-secondary px-2.5 py-1.5 text-xs text-secondary-foreground">
          {product.audience}
        </p>
        <ul className="flex-1 space-y-2 text-sm text-muted-foreground">
          {product.features.map((feature) => (
            <li key={feature} className="flex gap-2">
              <span className="mt-1 block h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
              {feature}
            </li>
          ))}
        </ul>
        <a
          href={product.docUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={buttonVariants({ variant: "outline", size: "sm", className: "w-fit" })}
        >
          Documentation <ExternalLink className="ml-1 h-3 w-3" />
        </a>
      </CardContent>
    </Card>
  )
}
