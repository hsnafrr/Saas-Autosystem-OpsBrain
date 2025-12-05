"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Bot, GitBranch, Zap, Database } from "lucide-react"

const usage = [
  { name: "AI Agents", used: 12, limit: 20, icon: Bot },
  { name: "Workflows", used: 8, limit: 50, icon: GitBranch },
  { name: "Tokens", used: 345000, limit: 500000, icon: Zap, format: "k" },
  { name: "Storage", used: 2.4, limit: 5, icon: Database, unit: "GB" },
]

export function UsageMetrics() {
  const formatValue = (value: number, format?: string, unit?: string) => {
    if (format === "k") return `${(value / 1000).toFixed(0)}K`
    if (unit) return `${value}${unit}`
    return value.toString()
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Usage This Period</CardTitle>
        <CardDescription>January 1 - January 31, 2025</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {usage.map((metric) => {
            const percentage = (metric.used / metric.limit) * 100
            return (
              <div key={metric.name} className="space-y-3">
                <div className="flex items-center gap-2">
                  <metric.icon className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm font-medium">{metric.name}</span>
                </div>
                <div className="space-y-2">
                  <Progress value={percentage} className="h-2" />
                  <div className="flex justify-between text-xs text-muted-foreground">
                    <span>{formatValue(metric.used, metric.format, metric.unit)} used</span>
                    <span>{formatValue(metric.limit, metric.format, metric.unit)} limit</span>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </CardContent>
    </Card>
  )
}
