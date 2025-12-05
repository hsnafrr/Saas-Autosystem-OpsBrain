import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Bot, GitBranch, Upload, Play } from "lucide-react"
import Link from "next/link"

const actions = [
  {
    name: "Create Agent",
    description: "Build a new AI agent",
    icon: Bot,
    href: "/dashboard/agents/new",
    variant: "default" as const,
  },
  {
    name: "New Workflow",
    description: "Design automation flow",
    icon: GitBranch,
    href: "/dashboard/workflows/new",
    variant: "outline" as const,
  },
  {
    name: "Upload Document",
    description: "Add to knowledge base",
    icon: Upload,
    href: "/dashboard/knowledge",
    variant: "outline" as const,
  },
]

export function QuickActions() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Quick Actions</CardTitle>
        <CardDescription>Get started with common tasks</CardDescription>
      </CardHeader>
      <CardContent className="space-y-3">
        {actions.map((action) => (
          <Link key={action.name} href={action.href}>
            <Button variant={action.variant} className="w-full justify-start h-auto py-3">
              <action.icon className="mr-3 h-5 w-5" />
              <div className="text-left">
                <p className="font-medium">{action.name}</p>
                <p className="text-xs text-muted-foreground font-normal">{action.description}</p>
              </div>
            </Button>
          </Link>
        ))}

        <div className="pt-4 border-t border-border">
          <p className="text-xs text-muted-foreground mb-3">Recent Agents</p>
          <div className="space-y-2">
            {["Marketing Agent", "Support Bot"].map((agent) => (
              <div
                key={agent}
                className="flex items-center justify-between p-2 rounded-lg hover:bg-secondary/50 transition-colors cursor-pointer"
              >
                <div className="flex items-center gap-2">
                  <div className="flex h-6 w-6 items-center justify-center rounded bg-primary/10">
                    <Bot className="h-3 w-3 text-primary" />
                  </div>
                  <span className="text-sm">{agent}</span>
                </div>
                <Button size="icon" variant="ghost" className="h-7 w-7">
                  <Play className="h-3 w-3" />
                </Button>
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
