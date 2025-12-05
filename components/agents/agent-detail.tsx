"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Textarea } from "@/components/ui/textarea"
import { Bot, Play, Pause, Settings, CheckCircle2, XCircle, ArrowLeft, Loader2, Send } from "lucide-react"
import Link from "next/link"
import { cn } from "@/lib/utils"

// Mock data
const agent = {
  id: "agt_1",
  name: "Marketing Content Agent",
  description: "Generates marketing copy, blog posts, and social media content based on product knowledge.",
  type: "marketing",
  status: "active",
  model: "gpt-4o",
  temperature: 0.7,
  systemPrompt:
    "You are a creative marketing expert. Generate engaging content that resonates with the target audience while maintaining brand voice and guidelines.",
  tools: ["web_search", "rag_query"],
  ragEnabled: true,
  vectorIndexId: "idx_1",
  totalRuns: 1234,
  successRate: 98.5,
  avgDuration: "4.2s",
  lastRun: "2 min ago",
  createdAt: "2025-01-01",
}

const recentRuns = [
  {
    id: "run_1",
    status: "completed",
    duration: "3.8s",
    tokens: 1234,
    time: "2 min ago",
    input: "Write a blog post about AI",
  },
  {
    id: "run_2",
    status: "completed",
    duration: "4.1s",
    tokens: 987,
    time: "15 min ago",
    input: "Generate social media captions",
  },
  {
    id: "run_3",
    status: "failed",
    duration: "1.2s",
    tokens: 0,
    time: "1 hour ago",
    input: "Create email newsletter",
    error: "Rate limit exceeded",
  },
  {
    id: "run_4",
    status: "completed",
    duration: "5.2s",
    tokens: 2345,
    time: "2 hours ago",
    input: "Write product descriptions",
  },
]

export function AgentDetail({ agentId }: { agentId: string }) {
  const [isRunning, setIsRunning] = useState(false)
  const [input, setInput] = useState("")
  const [output, setOutput] = useState("")

  const handleRun = async () => {
    if (!input.trim()) return
    setIsRunning(true)
    setOutput("")

    // Simulate streaming response
    const response =
      "Here's your generated content:\n\n**Blog Post: The Future of AI in Marketing**\n\nArtificial Intelligence is revolutionizing how businesses approach marketing. From personalized content recommendations to automated campaign optimization, AI tools are empowering marketers to achieve unprecedented levels of efficiency and effectiveness.\n\n*Key benefits include:*\n- Automated content generation\n- Predictive analytics\n- Customer segmentation\n- Real-time optimization"

    for (let i = 0; i <= response.length; i++) {
      await new Promise((resolve) => setTimeout(resolve, 20))
      setOutput(response.slice(0, i))
    }

    setIsRunning(false)
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link href="/dashboard/agents">
            <Button variant="ghost" size="icon">
              <ArrowLeft className="h-4 w-4" />
            </Button>
          </Link>
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <Bot className="h-6 w-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-2xl font-bold tracking-tight">{agent.name}</h1>
                <Badge variant={agent.status === "active" ? "default" : "secondary"}>{agent.status}</Badge>
              </div>
              <p className="text-muted-foreground">{agent.description}</p>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="icon">
            <Settings className="h-4 w-4" />
          </Button>
          <Button>
            {agent.status === "active" ? (
              <>
                <Pause className="mr-2 h-4 w-4" />
                Pause
              </>
            ) : (
              <>
                <Play className="mr-2 h-4 w-4" />
                Activate
              </>
            )}
          </Button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid gap-4 sm:grid-cols-4">
        {[
          { label: "Total Runs", value: agent.totalRuns.toLocaleString() },
          { label: "Success Rate", value: `${agent.successRate}%` },
          { label: "Avg Duration", value: agent.avgDuration },
          { label: "Last Run", value: agent.lastRun },
        ].map((stat) => (
          <Card key={stat.label}>
            <CardContent className="pt-6">
              <p className="text-2xl font-bold">{stat.value}</p>
              <p className="text-sm text-muted-foreground">{stat.label}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Tabs */}
      <Tabs defaultValue="playground">
        <TabsList>
          <TabsTrigger value="playground">Playground</TabsTrigger>
          <TabsTrigger value="runs">Run History</TabsTrigger>
          <TabsTrigger value="config">Configuration</TabsTrigger>
        </TabsList>

        <TabsContent value="playground" className="space-y-4 mt-4">
          <div className="grid gap-4 lg:grid-cols-2">
            {/* Input */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Input</CardTitle>
                <CardDescription>Enter your task or prompt</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <Textarea
                  placeholder="What would you like the agent to do?"
                  rows={8}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                />
                <Button onClick={handleRun} disabled={isRunning || !input.trim()} className="w-full">
                  {isRunning ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Running...
                    </>
                  ) : (
                    <>
                      <Send className="mr-2 h-4 w-4" />
                      Run Agent
                    </>
                  )}
                </Button>
              </CardContent>
            </Card>

            {/* Output */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Output</CardTitle>
                <CardDescription>Agent response</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="min-h-[200px] rounded-lg border border-border bg-secondary/30 p-4 font-mono text-sm whitespace-pre-wrap">
                  {output || <span className="text-muted-foreground">Output will appear here...</span>}
                  {isRunning && <span className="animate-pulse">|</span>}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="runs" className="mt-4">
          <Card>
            <CardHeader>
              <CardTitle>Run History</CardTitle>
              <CardDescription>Recent executions of this agent</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {recentRuns.map((run) => (
                  <div
                    key={run.id}
                    className="flex items-center justify-between p-4 rounded-lg border border-border hover:bg-secondary/50 transition-colors cursor-pointer"
                  >
                    <div className="flex items-center gap-4">
                      <div
                        className={cn(
                          "flex h-8 w-8 items-center justify-center rounded-full",
                          run.status === "completed" && "bg-green-500/10 text-green-500",
                          run.status === "failed" && "bg-red-500/10 text-red-500",
                        )}
                      >
                        {run.status === "completed" ? (
                          <CheckCircle2 className="h-4 w-4" />
                        ) : (
                          <XCircle className="h-4 w-4" />
                        )}
                      </div>
                      <div>
                        <p className="font-medium truncate max-w-md">{run.input}</p>
                        {run.error && <p className="text-sm text-red-500">{run.error}</p>}
                      </div>
                    </div>
                    <div className="flex items-center gap-6 text-sm text-muted-foreground">
                      <span>{run.duration}</span>
                      <span>{run.tokens} tokens</span>
                      <span>{run.time}</span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="config" className="mt-4">
          <Card>
            <CardHeader>
              <CardTitle>Configuration</CardTitle>
              <CardDescription>Agent settings and parameters</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <p className="text-sm font-medium">Model</p>
                  <p className="text-sm text-muted-foreground font-mono">{agent.model}</p>
                </div>
                <div>
                  <p className="text-sm font-medium">Temperature</p>
                  <p className="text-sm text-muted-foreground">{agent.temperature}</p>
                </div>
                <div>
                  <p className="text-sm font-medium">RAG Enabled</p>
                  <p className="text-sm text-muted-foreground">{agent.ragEnabled ? "Yes" : "No"}</p>
                </div>
                <div>
                  <p className="text-sm font-medium">Tools</p>
                  <p className="text-sm text-muted-foreground">{agent.tools.join(", ")}</p>
                </div>
              </div>

              <div>
                <p className="text-sm font-medium mb-2">System Prompt</p>
                <div className="p-4 rounded-lg border border-border bg-secondary/30 font-mono text-sm">
                  {agent.systemPrompt}
                </div>
              </div>

              <Button variant="outline">
                <Settings className="mr-2 h-4 w-4" />
                Edit Configuration
              </Button>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
