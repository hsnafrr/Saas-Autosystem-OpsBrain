import { Card, CardContent } from "@/components/ui/card"
import { Database, FileText, Hash, Zap } from "lucide-react"

const stats = [
  { name: "Vector Indexes", value: "4", icon: Database },
  { name: "Documents", value: "156", icon: FileText },
  { name: "Total Chunks", value: "12.4K", icon: Hash },
  { name: "Tokens Indexed", value: "2.1M", icon: Zap },
]

export function KnowledgeStats() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat) => (
        <Card key={stat.name}>
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                <stat.icon className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold">{stat.value}</p>
                <p className="text-sm text-muted-foreground">{stat.name}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
