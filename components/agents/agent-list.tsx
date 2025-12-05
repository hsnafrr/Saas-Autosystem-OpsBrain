"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Bot, Play, Pause, MoreHorizontal, Edit, Copy, Trash2, Clock, CheckCircle2 } from "lucide-react"
import { cn } from "@/lib/utils"
import Link from "next/link"

const agents = [
  {
    id: "agt_1",
    name: "Marketing Content Agent",
    description: "Generates marketing copy, blog posts, and social media content based on product knowledge.",
    type: "marketing",
    status: "active",
    model: "gpt-4o",
    lastRun: "2 min ago",
    totalRuns: 1234,
    successRate: 98.5,
  },
  {
    id: "agt_2",
    name: "Customer Support Bot",
    description: "Handles customer inquiries and support tickets automatically.",
    type: "custom",
    status: "active",
    model: "gpt-4o-mini",
    lastRun: "5 min ago",
    totalRuns: 5678,
    successRate: 99.2,
  },
  {
    id: "agt_3",
    name: "Data Analyzer",
    description: "Analyzes datasets and generates insights, reports, and visualizations.",
    type: "data_analyzer",
    status: "paused",
    model: "claude-3-5-sonnet",
    lastRun: "1 hour ago",
    totalRuns: 890,
    successRate: 97.8,
  },
  {
    id: "agt_4",
    name: "Code Review Assistant",
    description: "Reviews pull requests and provides code quality feedback.",
    type: "custom",
    status: "active",
    model: "gpt-4o",
    lastRun: "30 min ago",
    totalRuns: 456,
    successRate: 99.5,
  },
  {
    id: "agt_5",
    name: "Email Drafter",
    description: "Composes professional emails based on context and instructions.",
    type: "marketing",
    status: "draft",
    model: "gpt-4o-mini",
    lastRun: "Never",
    totalRuns: 0,
    successRate: 0,
  },
]

export function AgentList() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {agents.map((agent) => (
        <Card key={agent.id} className="group hover:border-primary/50 transition-colors">
          <CardContent className="p-6">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <Bot className="h-5 w-5" />
                </div>
                <div>
                  <div
                    className={cn(
                      "inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10px] font-medium",
                      agent.status === "active" && "bg-green-500/10 text-green-500",
                      agent.status === "paused" && "bg-yellow-500/10 text-yellow-500",
                      agent.status === "draft" && "bg-muted text-muted-foreground",
                    )}
                  >
                    <span
                      className={cn(
                        "h-1.5 w-1.5 rounded-full",
                        agent.status === "active" && "bg-green-500",
                        agent.status === "paused" && "bg-yellow-500",
                        agent.status === "draft" && "bg-muted-foreground",
                      )}
                    />
                    {agent.status}
                  </div>
                </div>
              </div>

              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <MoreHorizontal className="h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem>
                    <Edit className="mr-2 h-4 w-4" />
                    Edit
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <Copy className="mr-2 h-4 w-4" />
                    Duplicate
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem className="text-destructive">
                    <Trash2 className="mr-2 h-4 w-4" />
                    Delete
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>

            <Link href={`/dashboard/agents/${agent.id}`}>
              <h3 className="mt-4 font-semibold hover:text-primary transition-colors">{agent.name}</h3>
            </Link>
            <p className="mt-1 text-sm text-muted-foreground line-clamp-2">{agent.description}</p>

            <div className="mt-4 flex items-center gap-4 text-xs text-muted-foreground">
              <span className="flex items-center gap-1">
                <Clock className="h-3 w-3" />
                {agent.lastRun}
              </span>
              <span>{agent.totalRuns.toLocaleString()} runs</span>
              {agent.successRate > 0 && (
                <span className="flex items-center gap-1 text-green-500">
                  <CheckCircle2 className="h-3 w-3" />
                  {agent.successRate}%
                </span>
              )}
            </div>

            <div className="mt-4 pt-4 border-t border-border flex items-center justify-between">
              <span className="text-xs text-muted-foreground font-mono bg-secondary px-2 py-1 rounded">
                {agent.model}
              </span>
              <div className="flex items-center gap-2">
                {agent.status === "active" ? (
                  <Button size="sm" variant="ghost" className="h-8">
                    <Pause className="mr-1 h-3 w-3" />
                    Pause
                  </Button>
                ) : agent.status === "paused" ? (
                  <Button size="sm" variant="ghost" className="h-8">
                    <Play className="mr-1 h-3 w-3" />
                    Resume
                  </Button>
                ) : null}
                <Link href={`/dashboard/agents/${agent.id}/run`}>
                  <Button size="sm" className="h-8">
                    <Play className="mr-1 h-3 w-3" />
                    Run
                  </Button>
                </Link>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
