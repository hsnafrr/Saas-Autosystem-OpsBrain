"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { X, Webhook, Bot, Globe, GitBranch, Clock, Database } from "lucide-react"

interface WorkflowNode {
  id: string
  type: string
  name: string
  config: Record<string, unknown>
  position: { x: number; y: number }
}

interface NodeConfigPanelProps {
  node: WorkflowNode
  onUpdate: (updates: Partial<WorkflowNode>) => void
  onClose: () => void
}

const nodeIcons: Record<string, typeof Webhook> = {
  trigger: Webhook,
  ai_task: Bot,
  http_request: Globe,
  condition: GitBranch,
  wait: Clock,
  database_action: Database,
}

export function NodeConfigPanel({ node, onUpdate, onClose }: NodeConfigPanelProps) {
  const Icon = nodeIcons[node.type] || Webhook

  return (
    <div className="w-80 border-l border-border bg-card overflow-y-auto">
      <div className="sticky top-0 bg-card border-b border-border p-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Icon className="h-4 w-4 text-primary" />
          <span className="font-semibold">Configure Node</span>
        </div>
        <Button variant="ghost" size="icon" className="h-8 w-8" onClick={onClose}>
          <X className="h-4 w-4" />
        </Button>
      </div>

      <div className="p-4 space-y-6">
        {/* Node Name */}
        <div className="space-y-2">
          <Label>Node Name</Label>
          <Input value={node.name} onChange={(e) => onUpdate({ name: e.target.value })} />
        </div>

        {/* Type-specific Config */}
        {node.type === "trigger" && (
          <>
            <div className="space-y-2">
              <Label>HTTP Method</Label>
              <Select
                value={(node.config.method as string) || "POST"}
                onValueChange={(value) => onUpdate({ config: { ...node.config, method: value } })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="GET">GET</SelectItem>
                  <SelectItem value="POST">POST</SelectItem>
                  <SelectItem value="PUT">PUT</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Webhook URL</Label>
              <div className="flex items-center gap-2">
                <Input value="https://api.morfosa.io/webhook/..." readOnly className="font-mono text-xs" />
              </div>
              <p className="text-xs text-muted-foreground">Send requests to this URL to trigger the workflow</p>
            </div>
          </>
        )}

        {node.type === "ai_task" && (
          <>
            <div className="space-y-2">
              <Label>AI Model</Label>
              <Select
                value={(node.config.model as string) || "gpt-4o-mini"}
                onValueChange={(value) => onUpdate({ config: { ...node.config, model: value } })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="gpt-4o">GPT-4o</SelectItem>
                  <SelectItem value="gpt-4o-mini">GPT-4o Mini</SelectItem>
                  <SelectItem value="claude-3-5-sonnet">Claude 3.5 Sonnet</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>System Prompt</Label>
              <Textarea
                rows={4}
                placeholder="You are a helpful assistant..."
                value={(node.config.systemPrompt as string) || ""}
                onChange={(e) => onUpdate({ config: { ...node.config, systemPrompt: e.target.value } })}
              />
            </div>
            <div className="space-y-2">
              <Label>User Prompt</Label>
              <Textarea
                rows={4}
                placeholder="Use {{variable}} for dynamic values"
                value={(node.config.userPrompt as string) || ""}
                onChange={(e) => onUpdate({ config: { ...node.config, userPrompt: e.target.value } })}
              />
              <p className="text-xs text-muted-foreground">Access previous node output with {"{{node_id.output}}"}</p>
            </div>
          </>
        )}

        {node.type === "http_request" && (
          <>
            <div className="space-y-2">
              <Label>Method</Label>
              <Select
                value={(node.config.method as string) || "GET"}
                onValueChange={(value) => onUpdate({ config: { ...node.config, method: value } })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="GET">GET</SelectItem>
                  <SelectItem value="POST">POST</SelectItem>
                  <SelectItem value="PUT">PUT</SelectItem>
                  <SelectItem value="DELETE">DELETE</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>URL</Label>
              <Input
                placeholder="https://api.example.com/endpoint"
                value={(node.config.url as string) || ""}
                onChange={(e) => onUpdate({ config: { ...node.config, url: e.target.value } })}
              />
            </div>
            <div className="space-y-2">
              <Label>Headers (JSON)</Label>
              <Textarea
                rows={3}
                placeholder='{"Authorization": "Bearer {{secrets.API_KEY}}"}'
                className="font-mono text-xs"
                value={(node.config.headers as string) || ""}
                onChange={(e) => onUpdate({ config: { ...node.config, headers: e.target.value } })}
              />
            </div>
            <div className="space-y-2">
              <Label>Body (JSON)</Label>
              <Textarea
                rows={4}
                placeholder='{"data": {{previous_node.output}}}'
                className="font-mono text-xs"
                value={(node.config.body as string) || ""}
                onChange={(e) => onUpdate({ config: { ...node.config, body: e.target.value } })}
              />
            </div>
          </>
        )}

        {node.type === "condition" && (
          <>
            <div className="space-y-2">
              <Label>Condition Expression</Label>
              <Textarea
                rows={3}
                placeholder="previous_node.output.score >= 70"
                className="font-mono text-sm"
                value={(node.config.expression as string) || ""}
                onChange={(e) => onUpdate({ config: { ...node.config, expression: e.target.value } })}
              />
              <p className="text-xs text-muted-foreground">JavaScript expression that evaluates to true/false</p>
            </div>
          </>
        )}

        {node.type === "wait" && (
          <>
            <div className="space-y-2">
              <Label>Wait Duration</Label>
              <Select
                value={(node.config.duration as string) || "1h"}
                onValueChange={(value) => onUpdate({ config: { ...node.config, duration: value } })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="5m">5 minutes</SelectItem>
                  <SelectItem value="15m">15 minutes</SelectItem>
                  <SelectItem value="1h">1 hour</SelectItem>
                  <SelectItem value="6h">6 hours</SelectItem>
                  <SelectItem value="24h">24 hours</SelectItem>
                  <SelectItem value="7d">7 days</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </>
        )}

        {node.type === "database_action" && (
          <>
            <div className="space-y-2">
              <Label>Action</Label>
              <Select
                value={(node.config.action as string) || "insert"}
                onValueChange={(value) => onUpdate({ config: { ...node.config, action: value } })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="insert">Insert</SelectItem>
                  <SelectItem value="update">Update</SelectItem>
                  <SelectItem value="delete">Delete</SelectItem>
                  <SelectItem value="query">Query</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Table</Label>
              <Input
                placeholder="table_name"
                value={(node.config.table as string) || ""}
                onChange={(e) => onUpdate({ config: { ...node.config, table: e.target.value } })}
              />
            </div>
            <div className="space-y-2">
              <Label>Data (JSON)</Label>
              <Textarea
                rows={4}
                placeholder='{"field": {{node.output}}}'
                className="font-mono text-xs"
                value={(node.config.data as string) || ""}
                onChange={(e) => onUpdate({ config: { ...node.config, data: e.target.value } })}
              />
            </div>
          </>
        )}
      </div>
    </div>
  )
}
