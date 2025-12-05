"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { GitBranch, Play, Edit, CheckCircle2, XCircle, ArrowLeft, Loader2, Download, RefreshCw } from "lucide-react"
import Link from "next/link"
import { cn } from "@/lib/utils"

const workflow = {
  id: "wfl_1",
  name: "Lead Qualification Pipeline",
  description: "Qualifies leads from webhook and routes to appropriate team",
  status: "active",
  version: 3,
  nodes: 6,
  totalRuns: 2345,
  successRate: 97.2,
  avgDuration: "12.4s",
  lastRun: "5 min ago",
}

const runs = [
  {
    id: "run_1",
    status: "completed",
    trigger: "Webhook",
    duration: "11.2s",
    steps: 6,
    completedSteps: 6,
    startedAt: "2 min ago",
    input: { lead: { name: "John Doe", email: "john@example.com" } },
  },
  {
    id: "run_2",
    status: "running",
    trigger: "Manual",
    duration: "4.5s",
    steps: 6,
    completedSteps: 3,
    startedAt: "Just now",
    currentStep: "AI Qualification",
  },
  {
    id: "run_3",
    status: "failed",
    trigger: "Webhook",
    duration: "8.1s",
    steps: 6,
    completedSteps: 4,
    startedAt: "15 min ago",
    error: "HTTP request timeout",
  },
  {
    id: "run_4",
    status: "completed",
    trigger: "Schedule",
    duration: "14.8s",
    steps: 6,
    completedSteps: 6,
    startedAt: "1 hour ago",
  },
]

export function WorkflowDetail({ workflowId }: { workflowId: string }) {
  const [isRunning, setIsRunning] = useState(false)

  const handleRun = async () => {
    setIsRunning(true)
    await new Promise((resolve) => setTimeout(resolve, 2000))
    setIsRunning(false)
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link href="/dashboard/workflows">
            <Button variant="ghost" size="icon">
              <ArrowLeft className="h-4 w-4" />
            </Button>
          </Link>
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <GitBranch className="h-6 w-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-2xl font-bold tracking-tight">{workflow.name}</h1>
                <Badge>{workflow.status}</Badge>
                <span className="text-sm text-muted-foreground">v{workflow.version}</span>
              </div>
              <p className="text-muted-foreground">{workflow.description}</p>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Link href={`/dashboard/workflows/${workflowId}/edit`}>
            <Button variant="outline">
              <Edit className="mr-2 h-4 w-4" />
              Edit
            </Button>
          </Link>
          <Button onClick={handleRun} disabled={isRunning}>
            {isRunning ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Running...
              </>
            ) : (
              <>
                <Play className="mr-2 h-4 w-4" />
                Run
              </>
            )}
          </Button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid gap-4 sm:grid-cols-4">
        {[
          { label: "Total Runs", value: workflow.totalRuns.toLocaleString() },
          { label: "Success Rate", value: `${workflow.successRate}%` },
          { label: "Avg Duration", value: workflow.avgDuration },
          { label: "Last Run", value: workflow.lastRun },
        ].map((stat) => (
          <Card key={stat.label}>
            <CardContent className="pt-6">
              <p className="text-2xl font-bold">{stat.value}</p>
              <p className="text-sm text-muted-foreground">{stat.label}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Runs Tab */}
      <Tabs defaultValue="runs">
        <TabsList>
          <TabsTrigger value="runs">Run History</TabsTrigger>
          <TabsTrigger value="settings">Settings</TabsTrigger>
        </TabsList>

        <TabsContent value="runs" className="space-y-4 mt-4">
          {runs.map((run) => (
            <Card key={run.id} className="hover:border-primary/50 transition-colors cursor-pointer">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div
                      className={cn(
                        "flex h-10 w-10 items-center justify-center rounded-full",
                        run.status === "completed" && "bg-green-500/10 text-green-500",
                        run.status === "running" && "bg-primary/10 text-primary",
                        run.status === "failed" && "bg-red-500/10 text-red-500",
                      )}
                    >
                      {run.status === "completed" && <CheckCircle2 className="h-5 w-5" />}
                      {run.status === "running" && <Loader2 className="h-5 w-5 animate-spin" />}
                      {run.status === "failed" && <XCircle className="h-5 w-5" />}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <p className="font-medium">Run #{run.id.split("_")[1]}</p>
                        <Badge variant="outline" className="text-xs">
                          {run.trigger}
                        </Badge>
                      </div>
                      {run.currentStep && <p className="text-sm text-primary">Currently: {run.currentStep}</p>}
                      {run.error && <p className="text-sm text-red-500">{run.error}</p>}
                    </div>
                  </div>
                  <div className="flex items-center gap-6 text-sm text-muted-foreground">
                    <div className="text-right">
                      <p>
                        {run.completedSteps}/{run.steps} steps
                      </p>
                      <div className="w-24 h-1.5 bg-secondary rounded-full mt-1">
                        <div
                          className={cn(
                            "h-1.5 rounded-full transition-all",
                            run.status === "completed" && "bg-green-500",
                            run.status === "running" && "bg-primary",
                            run.status === "failed" && "bg-red-500",
                          )}
                          style={{ width: `${(run.completedSteps / run.steps) * 100}%` }}
                        />
                      </div>
                    </div>
                    <span>{run.duration}</span>
                    <span>{run.startedAt}</span>
                    {run.status === "failed" && (
                      <Button size="sm" variant="outline">
                        <RefreshCw className="mr-2 h-3 w-3" />
                        Retry
                      </Button>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </TabsContent>

        <TabsContent value="settings" className="mt-4">
          <Card>
            <CardHeader>
              <CardTitle>Workflow Settings</CardTitle>
              <CardDescription>Configure triggers and scheduling</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center justify-between p-4 rounded-lg border border-border">
                <div>
                  <p className="font-medium">Webhook Endpoint</p>
                  <code className="text-xs text-muted-foreground">https://api.morfosa.io/webhook/wfl_{workflowId}</code>
                </div>
                <Button variant="outline" size="sm">
                  Copy
                </Button>
              </div>

              <div className="flex items-center justify-between p-4 rounded-lg border border-border">
                <div>
                  <p className="font-medium">Export DSL</p>
                  <p className="text-sm text-muted-foreground">Download workflow as JSON</p>
                </div>
                <Button variant="outline" size="sm">
                  <Download className="mr-2 h-4 w-4" />
                  Export
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
