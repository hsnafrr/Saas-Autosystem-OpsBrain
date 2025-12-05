import { Card, CardContent } from "@/components/ui/card"
import { Bot, GitBranch, Database, Zap, TrendingUp, TrendingDown } from "lucide-react"
import { cn } from "@/lib/utils"

const stats = [
  {
    name: "Active Agents",
    value: "12",
    change: "+2",
    changeType: "positive",
    icon: Bot,
  },
  {
    name: "Workflows Running",
    value: "3",
    change: "-1",
    changeType: "neutral",
    icon: GitBranch,
  },
  {
    name: "Documents Indexed",
    value: "1,234",
    change: "+156",
    changeType: "positive",
    icon: Database,
  },
  {
    name: "Tokens Used",
    value: "45.2K",
    change: "52%",
    changeType: "warning",
    description: "of 100K monthly",
    icon: Zap,
  },
]

export function DashboardStats() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat) => (
        <Card key={stat.name}>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                <stat.icon className="h-5 w-5 text-primary" />
              </div>
              {stat.changeType !== "warning" && (
                <div
                  className={cn(
                    "flex items-center text-xs font-medium",
                    stat.changeType === "positive" && "text-green-500",
                    stat.changeType === "negative" && "text-red-500",
                    stat.changeType === "neutral" && "text-muted-foreground",
                  )}
                >
                  {stat.changeType === "positive" ? (
                    <TrendingUp className="mr-1 h-3 w-3" />
                  ) : stat.changeType === "negative" ? (
                    <TrendingDown className="mr-1 h-3 w-3" />
                  ) : null}
                  {stat.change}
                </div>
              )}
            </div>
            <div className="mt-4">
              <p className="text-2xl font-bold">{stat.value}</p>
              <p className="text-sm text-muted-foreground">{stat.name}</p>
              {stat.description && (
                <div className="mt-2">
                  <div className="h-1.5 w-full rounded-full bg-secondary">
                    <div className="h-1.5 rounded-full bg-primary" style={{ width: stat.change }} />
                  </div>
                  <p className="mt-1 text-xs text-muted-foreground">{stat.description}</p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
