"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  ArrowLeft,
  Save,
  Play,
  Plus,
  Trash2,
  Webhook,
  Bot,
  Globe,
  GitBranch,
  Clock,
  Database,
  Loader2,
} from "lucide-react"
import Link from "next/link"
import { cn } from "@/lib/utils"
import { NodeConfigPanel } from "./node-config-panel"

type NodeType = "trigger" | "ai_task" | "http_request" | "condition" | "wait" | "database_action"

interface WorkflowNode {
  id: string
  type: NodeType
  name: string
  config: Record<string, unknown>
  position: { x: number; y: number }
}

const nodeTypes = [
  {
    type: "trigger" as NodeType,
    name: "Webhook Trigger",
    icon: Webhook,
    color: "text-blue-500",
    bgColor: "bg-blue-500/10",
  },
  { type: "ai_task" as NodeType, name: "AI Task", icon: Bot, color: "text-purple-500", bgColor: "bg-purple-500/10" },
  {
    type: "http_request" as NodeType,
    name: "HTTP Request",
    icon: Globe,
    color: "text-green-500",
    bgColor: "bg-green-500/10",
  },
  {
    type: "condition" as NodeType,
    name: "Condition",
    icon: GitBranch,
    color: "text-yellow-500",
    bgColor: "bg-yellow-500/10",
  },
  { type: "wait" as NodeType, name: "Wait/Delay", icon: Clock, color: "text-orange-500", bgColor: "bg-orange-500/10" },
  {
    type: "database_action" as NodeType,
    name: "Database",
    icon: Database,
    color: "text-cyan-500",
    bgColor: "bg-cyan-500/10",
  },
]

const initialNodes: WorkflowNode[] = [
  { id: "node_1", type: "trigger", name: "Webhook Trigger", config: { method: "POST" }, position: { x: 0, y: 0 } },
]

export function WorkflowBuilder({ workflowId }: { workflowId?: string }) {
  const [workflowName, setWorkflowName] = useState(workflowId ? "Lead Qualification Pipeline" : "Untitled Workflow")
  const [nodes, setNodes] = useState<WorkflowNode[]>(
    workflowId
      ? [
          {
            id: "node_1",
            type: "trigger",
            name: "Webhook Trigger",
            config: { method: "POST" },
            position: { x: 0, y: 0 },
          },
          {
            id: "node_2",
            type: "ai_task",
            name: "Qualify Lead",
            config: { model: "gpt-4o-mini" },
            position: { x: 0, y: 1 },
          },
          {
            id: "node_3",
            type: "condition",
            name: "Check Score",
            config: { expression: "score >= 70" },
            position: { x: 0, y: 2 },
          },
          {
            id: "node_4",
            type: "http_request",
            name: "Send to CRM",
            config: { method: "POST" },
            position: { x: 0, y: 3 },
          },
        ]
      : initialNodes,
  )
  const [selectedNode, setSelectedNode] = useState<WorkflowNode | null>(null)
  const [isSaving, setIsSaving] = useState(false)

  const addNode = (type: NodeType) => {
    const nodeType = nodeTypes.find((n) => n.type === type)!
    const newNode: WorkflowNode = {
      id: `node_${nodes.length + 1}`,
      type,
      name: nodeType.name,
      config: {},
      position: { x: 0, y: nodes.length },
    }
    setNodes([...nodes, newNode])
    setSelectedNode(newNode)
  }

  const removeNode = (nodeId: string) => {
    setNodes(nodes.filter((n) => n.id !== nodeId))
    if (selectedNode?.id === nodeId) {
      setSelectedNode(null)
    }
  }

  const updateNode = (nodeId: string, updates: Partial<WorkflowNode>) => {
    setNodes(nodes.map((n) => (n.id === nodeId ? { ...n, ...updates } : n)))
    if (selectedNode?.id === nodeId) {
      setSelectedNode({ ...selectedNode, ...updates })
    }
  }

  const handleSave = async () => {
    setIsSaving(true)
    await new Promise((resolve) => setTimeout(resolve, 1000))
    setIsSaving(false)
  }

  return (
    <div className="h-[calc(100vh-8rem)] flex flex-col -m-6">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-border bg-background px-6 py-3">
        <div className="flex items-center gap-4">
          <Link href="/dashboard/workflows">
            <Button variant="ghost" size="icon">
              <ArrowLeft className="h-4 w-4" />
            </Button>
          </Link>
          <Input
            value={workflowName}
            onChange={(e) => setWorkflowName(e.target.value)}
            className="text-lg font-semibold border-0 bg-transparent px-0 focus-visible:ring-0 w-64"
          />
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" onClick={handleSave} disabled={isSaving}>
            {isSaving ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Save className="mr-2 h-4 w-4" />}
            Save
          </Button>
          <Button>
            <Play className="mr-2 h-4 w-4" />
            Test Run
          </Button>
        </div>
      </div>

      <div className="flex-1 flex overflow-hidden">
        {/* Node Palette */}
        <div className="w-64 border-r border-border bg-card p-4 overflow-y-auto">
          <h3 className="text-sm font-semibold mb-4">Add Node</h3>
          <div className="space-y-2">
            {nodeTypes.map((nodeType) => (
              <button
                key={nodeType.type}
                onClick={() => addNode(nodeType.type)}
                className="w-full flex items-center gap-3 rounded-lg border border-border p-3 hover:border-primary/50 hover:bg-secondary/50 transition-colors text-left"
              >
                <div className={cn("flex h-8 w-8 items-center justify-center rounded-lg", nodeType.bgColor)}>
                  <nodeType.icon className={cn("h-4 w-4", nodeType.color)} />
                </div>
                <span className="text-sm font-medium">{nodeType.name}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Canvas */}
        <div className="flex-1 bg-secondary/30 p-6 overflow-auto">
          <div className="min-h-full flex flex-col items-center gap-2 py-8">
            {nodes.map((node, index) => {
              const nodeType = nodeTypes.find((n) => n.type === node.type)!
              return (
                <div key={node.id} className="flex flex-col items-center">
                  {/* Connector Line */}
                  {index > 0 && <div className="w-px h-8 bg-border" />}

                  {/* Node Card */}
                  <div
                    onClick={() => setSelectedNode(node)}
                    className={cn(
                      "w-72 rounded-lg border bg-card p-4 cursor-pointer transition-all hover:shadow-lg",
                      selectedNode?.id === node.id ? "border-primary ring-2 ring-primary/20" : "border-border",
                    )}
                  >
                    <div className="flex items-start gap-3">
                      <div
                        className={cn(
                          "flex h-10 w-10 items-center justify-center rounded-lg shrink-0",
                          nodeType.bgColor,
                        )}
                      >
                        <nodeType.icon className={cn("h-5 w-5", nodeType.color)} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <p className="font-medium truncate">{node.name}</p>
                          {nodes.length > 1 && index > 0 && (
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-6 w-6 opacity-0 group-hover:opacity-100"
                              onClick={(e) => {
                                e.stopPropagation()
                                removeNode(node.id)
                              }}
                            >
                              <Trash2 className="h-3 w-3" />
                            </Button>
                          )}
                        </div>
                        <p className="text-xs text-muted-foreground truncate">
                          {node.type === "trigger" && "Webhook endpoint"}
                          {node.type === "ai_task" && `Model: ${node.config.model || "Not configured"}`}
                          {node.type === "http_request" && `${node.config.method || "GET"} request`}
                          {node.type === "condition" && ((node.config.expression as string) || "No condition")}
                          {node.type === "wait" && "Delay execution"}
                          {node.type === "database_action" && "Database operation"}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Branch Indicator for Condition */}
                  {node.type === "condition" && index < nodes.length - 1 && (
                    <div className="flex items-center gap-4 mt-2">
                      <div className="flex flex-col items-center">
                        <span className="text-[10px] text-green-500 font-medium">TRUE</span>
                        <div className="w-px h-4 bg-green-500/50" />
                      </div>
                    </div>
                  )}
                </div>
              )
            })}

            {/* Add Node Button */}
            <div className="w-px h-8 bg-border" />
            <button
              onClick={() => addNode("http_request")}
              className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-dashed border-border hover:border-primary hover:bg-primary/10 transition-colors"
            >
              <Plus className="h-4 w-4 text-muted-foreground" />
            </button>
          </div>
        </div>

        {/* Config Panel */}
        {selectedNode && (
          <NodeConfigPanel
            node={selectedNode}
            onUpdate={(updates) => updateNode(selectedNode.id, updates)}
            onClose={() => setSelectedNode(null)}
          />
        )}
      </div>
    </div>
  )
}
