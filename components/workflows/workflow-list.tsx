"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { GitBranch, Play, MoreHorizontal, Edit, Copy, Trash2, Clock, CheckCircle2, Download } from "lucide-react"
import Link from "next/link"

const workflows = [
  {
    id: "wfl_1",
    name: "Lead Qualification Pipeline",
    description: "Qualifies leads from webhook and routes to appropriate team",
    status: "active",
    nodes: 6,
    lastRun: "5 min ago",
    totalRuns: 2345,
    successRate: 97.2,
    version: 3,
  },
  {
    id: "wfl_2",
    name: "Customer Onboarding",
    description: "Automated onboarding sequence for new customers",
    status: "active",
    nodes: 8,
    lastRun: "1 hour ago",
    totalRuns: 890,
    successRate: 99.1,
    version: 2,
  },
  {
    id: "wfl_3",
    name: "Content Publishing",
    description: "Review and publish content across multiple platforms",
    status: "paused",
    nodes: 5,
    lastRun: "2 days ago",
    totalRuns: 456,
    successRate: 95.8,
    version: 4,
  },
  {
    id: "wfl_4",
    name: "Data Sync Workflow",
    description: "Sync data between CRM and marketing tools",
    status: "draft",
    nodes: 4,
    lastRun: "Never",
    totalRuns: 0,
    successRate: 0,
    version: 1,
  },
]

export function WorkflowList() {
  return (
    <div className="space-y-4">
      {workflows.map((workflow) => (
        <Card key={workflow.id} className="group hover:border-primary/50 transition-colors">
          <CardContent className="p-6">
            <div className="flex items-start justify-between">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <GitBranch className="h-6 w-6" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <Link href={`/dashboard/workflows/${workflow.id}`}>
                      <h3 className="font-semibold hover:text-primary transition-colors">{workflow.name}</h3>
                    </Link>
                    <Badge
                      variant={
                        workflow.status === "active"
                          ? "default"
                          : workflow.status === "paused"
                            ? "secondary"
                            : "outline"
                      }
                    >
                      {workflow.status}
                    </Badge>
                    <span className="text-xs text-muted-foreground">v{workflow.version}</span>
                  </div>
                  <p className="mt-1 text-sm text-muted-foreground">{workflow.description}</p>

                  <div className="mt-3 flex items-center gap-4 text-xs text-muted-foreground">
                    <span>{workflow.nodes} nodes</span>
                    <span className="flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {workflow.lastRun}
                    </span>
                    <span>{workflow.totalRuns.toLocaleString()} runs</span>
                    {workflow.successRate > 0 && (
                      <span className="flex items-center gap-1 text-green-500">
                        <CheckCircle2 className="h-3 w-3" />
                        {workflow.successRate}%
                      </span>
                    )}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <Link href={`/dashboard/workflows/${workflow.id}/edit`}>
                  <Button variant="outline" size="sm">
                    <Edit className="mr-2 h-3 w-3" />
                    Edit
                  </Button>
                </Link>
                {workflow.status !== "draft" && (
                  <Link href={`/dashboard/workflows/${workflow.id}/run`}>
                    <Button size="sm">
                      <Play className="mr-2 h-3 w-3" />
                      Run
                    </Button>
                  </Link>
                )}
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon" className="h-8 w-8">
                      <MoreHorizontal className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem>
                      <Copy className="mr-2 h-4 w-4" />
                      Duplicate
                    </DropdownMenuItem>
                    <DropdownMenuItem>
                      <Download className="mr-2 h-4 w-4" />
                      Export JSON
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem className="text-destructive">
                      <Trash2 className="mr-2 h-4 w-4" />
                      Delete
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
