import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Bot, GitBranch, CheckCircle2, Clock, XCircle } from "lucide-react"
import { cn } from "@/lib/utils"

const activities = [
  {
    id: 1,
    type: "agent_run",
    name: "Marketing Content Agent",
    status: "completed",
    time: "2 min ago",
    details: "Generated 3 blog posts",
  },
  {
    id: 2,
    type: "workflow_run",
    name: "Lead Qualification Pipeline",
    status: "running",
    time: "5 min ago",
    details: "Processing lead from Webform",
  },
  {
    id: 3,
    type: "agent_run",
    name: "Customer Support Bot",
    status: "completed",
    time: "15 min ago",
    details: "Responded to 12 tickets",
  },
  {
    id: 4,
    type: "workflow_run",
    name: "Data Sync Workflow",
    status: "failed",
    time: "1 hour ago",
    details: "API rate limit exceeded",
  },
  {
    id: 5,
    type: "agent_run",
    name: "Data Analyzer",
    status: "completed",
    time: "2 hours ago",
    details: "Analyzed Q4 sales data",
  },
]

const statusIcons = {
  completed: CheckCircle2,
  running: Clock,
  failed: XCircle,
  pending: Clock,
}

const statusColors = {
  completed: "text-green-500",
  running: "text-primary animate-pulse",
  failed: "text-red-500",
  pending: "text-muted-foreground",
}

export function RecentActivity() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Activity</CardTitle>
        <CardDescription>Latest agent runs and workflow executions</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {activities.map((activity) => {
            const StatusIcon = statusIcons[activity.status as keyof typeof statusIcons]
            return (
              <div
                key={activity.id}
                className="flex items-start gap-4 p-3 rounded-lg hover:bg-secondary/50 transition-colors cursor-pointer"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-secondary">
                  {activity.type === "agent_run" ? (
                    <Bot className="h-5 w-5 text-muted-foreground" />
                  ) : (
                    <GitBranch className="h-5 w-5 text-muted-foreground" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <p className="font-medium truncate">{activity.name}</p>
                    <StatusIcon
                      className={cn("h-4 w-4 shrink-0", statusColors[activity.status as keyof typeof statusColors])}
                    />
                  </div>
                  <p className="text-sm text-muted-foreground truncate">{activity.details}</p>
                </div>
                <span className="text-xs text-muted-foreground whitespace-nowrap">{activity.time}</span>
              </div>
            )
          })}
        </div>
      </CardContent>
    </Card>
  )
}
