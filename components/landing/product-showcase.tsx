"use client"

import { useState } from "react"
import { cn } from "@/lib/utils"
import { Bot, GitBranch, Database, Play, CheckCircle2, Clock } from "lucide-react"

const tabs = [
  { id: "agents", label: "AI Agents", icon: Bot },
  { id: "workflows", label: "Workflows", icon: GitBranch },
  { id: "knowledge", label: "Knowledge Base", icon: Database },
]

export function ProductShowcase() {
  const [activeTab, setActiveTab] = useState("agents")

  return (
    <section id="product" className="py-24 lg:py-32 bg-secondary/30">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center mb-16">
          <h2 className="text-sm font-semibold text-primary uppercase tracking-wide">Product</h2>
          <p className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">See OpsBrain in action</p>
        </div>

        {/* Tabs */}
        <div className="flex justify-center mb-12">
          <div className="inline-flex rounded-lg border border-border bg-card p-1">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  "flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-md transition-colors",
                  activeTab === tab.id
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                <tab.icon className="h-4 w-4" />
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="rounded-xl border border-border bg-card overflow-hidden">
          {activeTab === "agents" && <AgentsDemo />}
          {activeTab === "workflows" && <WorkflowsDemo />}
          {activeTab === "knowledge" && <KnowledgeDemo />}
        </div>
      </div>
    </section>
  )
}

function AgentsDemo() {
  const agents = [
    { name: "Marketing Content Agent", type: "marketing", status: "active", lastRun: "2 min ago", runs: 1234 },
    { name: "Customer Support Bot", type: "custom", status: "active", lastRun: "5 min ago", runs: 5678 },
    { name: "Data Analyzer", type: "data_analyzer", status: "paused", lastRun: "1 hour ago", runs: 890 },
  ]

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold">Your Agents</h3>
        <button className="flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 transition-colors">
          <Bot className="h-4 w-4" />
          New Agent
        </button>
      </div>
      <div className="space-y-3">
        {agents.map((agent) => (
          <div
            key={agent.name}
            className="flex items-center justify-between p-4 rounded-lg border border-border bg-background hover:border-primary/50 transition-colors cursor-pointer"
          >
            <div className="flex items-center gap-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <Bot className="h-5 w-5" />
              </div>
              <div>
                <p className="font-medium">{agent.name}</p>
                <p className="text-sm text-muted-foreground">{agent.type}</p>
              </div>
            </div>
            <div className="flex items-center gap-6">
              <div className="text-right">
                <p className="text-sm font-medium">{agent.runs.toLocaleString()} runs</p>
                <p className="text-xs text-muted-foreground">Last: {agent.lastRun}</p>
              </div>
              <div
                className={cn(
                  "flex items-center gap-1 px-2 py-1 rounded text-xs font-medium",
                  agent.status === "active" ? "bg-green-500/10 text-green-500" : "bg-yellow-500/10 text-yellow-500",
                )}
              >
                <span
                  className={cn(
                    "h-1.5 w-1.5 rounded-full",
                    agent.status === "active" ? "bg-green-500" : "bg-yellow-500",
                  )}
                />
                {agent.status}
              </div>
              <button className="p-2 rounded-lg hover:bg-secondary transition-colors">
                <Play className="h-4 w-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function WorkflowsDemo() {
  const steps = [
    { id: 1, name: "Webhook Trigger", status: "completed", type: "trigger" },
    { id: 2, name: "AI Qualification", status: "completed", type: "ai_task" },
    { id: 3, name: "Route Decision", status: "running", type: "condition" },
    { id: 4, name: "Send to CRM", status: "pending", type: "http" },
    { id: 5, name: "Notify Team", status: "pending", type: "http" },
  ]

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold">Lead Qualification Pipeline</h3>
          <p className="text-sm text-muted-foreground">Run #1,234 - Started 45s ago</p>
        </div>
        <div className="flex items-center gap-2">
          <span className="flex items-center gap-1 text-sm text-yellow-500">
            <Clock className="h-4 w-4 animate-spin" />
            Running
          </span>
        </div>
      </div>

      <div className="relative">
        <div className="absolute left-5 top-0 bottom-0 w-px bg-border" />
        <div className="space-y-4">
          {steps.map((step, index) => (
            <div key={step.id} className="relative flex items-center gap-4 pl-10">
              <div
                className={cn(
                  "absolute left-0 flex h-10 w-10 items-center justify-center rounded-full border-2",
                  step.status === "completed" && "border-green-500 bg-green-500/10 text-green-500",
                  step.status === "running" && "border-primary bg-primary/10 text-primary animate-pulse",
                  step.status === "pending" && "border-border bg-card text-muted-foreground",
                )}
              >
                {step.status === "completed" ? (
                  <CheckCircle2 className="h-5 w-5" />
                ) : step.status === "running" ? (
                  <Clock className="h-5 w-5" />
                ) : (
                  <span className="text-sm font-medium">{index + 1}</span>
                )}
              </div>
              <div className="flex-1 p-4 rounded-lg border border-border bg-background">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">{step.name}</p>
                    <p className="text-xs text-muted-foreground uppercase">{step.type.replace("_", " ")}</p>
                  </div>
                  {step.status === "running" && <span className="text-xs text-primary">Processing...</span>}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function KnowledgeDemo() {
  const documents = [
    { name: "Product Documentation.pdf", chunks: 234, status: "ready" },
    { name: "FAQ Database.docx", chunks: 89, status: "ready" },
    { name: "API Reference.md", chunks: 156, status: "processing" },
  ]

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold">Knowledge Base</h3>
        <button className="flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 transition-colors">
          <Database className="h-4 w-4" />
          Upload Document
        </button>
      </div>

      <div className="grid gap-4 sm:grid-cols-3 mb-6">
        <div className="p-4 rounded-lg border border-border bg-background">
          <p className="text-2xl font-bold">3</p>
          <p className="text-sm text-muted-foreground">Documents</p>
        </div>
        <div className="p-4 rounded-lg border border-border bg-background">
          <p className="text-2xl font-bold">479</p>
          <p className="text-sm text-muted-foreground">Total Chunks</p>
        </div>
        <div className="p-4 rounded-lg border border-border bg-background">
          <p className="text-2xl font-bold">12.5K</p>
          <p className="text-sm text-muted-foreground">Tokens Indexed</p>
        </div>
      </div>

      <div className="space-y-3">
        {documents.map((doc) => (
          <div
            key={doc.name}
            className="flex items-center justify-between p-4 rounded-lg border border-border bg-background"
          >
            <div className="flex items-center gap-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <Database className="h-5 w-5" />
              </div>
              <div>
                <p className="font-medium">{doc.name}</p>
                <p className="text-sm text-muted-foreground">{doc.chunks} chunks</p>
              </div>
            </div>
            <div
              className={cn(
                "flex items-center gap-1 px-2 py-1 rounded text-xs font-medium",
                doc.status === "ready" ? "bg-green-500/10 text-green-500" : "bg-yellow-500/10 text-yellow-500",
              )}
            >
              {doc.status === "ready" ? (
                <CheckCircle2 className="h-3 w-3" />
              ) : (
                <Clock className="h-3 w-3 animate-spin" />
              )}
              {doc.status}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
