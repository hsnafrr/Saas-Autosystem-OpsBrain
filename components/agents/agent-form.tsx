"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { Slider } from "@/components/ui/slider"
import { Bot, Wand2, Database, Globe, Calculator, Code, Loader2, ChevronRight, ChevronLeft } from "lucide-react"
import { cn } from "@/lib/utils"

const models = [
  { value: "gpt-4o", label: "GPT-4o", description: "Most capable, best for complex tasks" },
  { value: "gpt-4o-mini", label: "GPT-4o Mini", description: "Fast and cost-effective" },
  { value: "claude-3-5-sonnet", label: "Claude 3.5 Sonnet", description: "Great for analysis and writing" },
  { value: "claude-3-5-haiku", label: "Claude 3.5 Haiku", description: "Fast and efficient" },
]

const tools = [
  { id: "web_search", name: "Web Search", description: "Search the internet", icon: Globe },
  { id: "rag_query", name: "Knowledge Base", description: "Query your documents", icon: Database },
  { id: "calculator", name: "Calculator", description: "Perform calculations", icon: Calculator },
  { id: "code_executor", name: "Code Executor", description: "Run code snippets", icon: Code },
]

const agentTypes = [
  { value: "marketing", label: "Marketing", description: "Content creation and copywriting" },
  { value: "data_analyzer", label: "Data Analyzer", description: "Data analysis and insights" },
  { value: "website_builder", label: "Website Builder", description: "Generate web content" },
  { value: "custom", label: "Custom", description: "Build from scratch" },
]

export function AgentForm() {
  const router = useRouter()
  const [step, setStep] = useState(1)
  const [isLoading, setIsLoading] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    type: "custom",
    model: "gpt-4o-mini",
    temperature: [0.7],
    maxTokens: 4096,
    systemPrompt: "",
    tools: [] as string[],
    ragEnabled: false,
    vectorIndexId: "",
    scheduleEnabled: false,
    scheduleCron: "",
  })

  const handleSubmit = async () => {
    setIsLoading(true)
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500))
    router.push("/dashboard/agents")
  }

  const toggleTool = (toolId: string) => {
    setFormData((prev) => ({
      ...prev,
      tools: prev.tools.includes(toolId) ? prev.tools.filter((t) => t !== toolId) : [...prev.tools, toolId],
    }))
  }

  return (
    <div className="space-y-6">
      {/* Progress Steps */}
      <div className="flex items-center justify-between">
        {[
          { num: 1, label: "Basic Info" },
          { num: 2, label: "Configuration" },
          { num: 3, label: "Tools & RAG" },
        ].map((s, i) => (
          <div key={s.num} className="flex items-center">
            <div
              className={cn(
                "flex h-8 w-8 items-center justify-center rounded-full text-sm font-medium",
                step >= s.num ? "bg-primary text-primary-foreground" : "bg-secondary text-muted-foreground",
              )}
            >
              {s.num}
            </div>
            <span
              className={cn(
                "ml-2 text-sm font-medium hidden sm:block",
                step >= s.num ? "text-foreground" : "text-muted-foreground",
              )}
            >
              {s.label}
            </span>
            {i < 2 && <div className={cn("mx-4 h-px w-8 sm:w-16", step > s.num ? "bg-primary" : "bg-border")} />}
          </div>
        ))}
      </div>

      {/* Step 1: Basic Info */}
      {step === 1 && (
        <Card>
          <CardHeader>
            <CardTitle>Basic Information</CardTitle>
            <CardDescription>Give your agent a name and description</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="name">Agent Name</Label>
              <Input
                id="name"
                placeholder="My AI Agent"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                placeholder="What does this agent do?"
                rows={3}
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              />
            </div>

            <div className="space-y-2">
              <Label>Agent Type</Label>
              <div className="grid gap-3 sm:grid-cols-2">
                {agentTypes.map((type) => (
                  <div
                    key={type.value}
                    onClick={() => setFormData({ ...formData, type: type.value })}
                    className={cn(
                      "flex items-center gap-3 rounded-lg border p-4 cursor-pointer transition-colors",
                      formData.type === type.value
                        ? "border-primary bg-primary/5"
                        : "border-border hover:border-primary/50",
                    )}
                  >
                    <div
                      className={cn(
                        "flex h-10 w-10 items-center justify-center rounded-lg",
                        formData.type === type.value ? "bg-primary/10" : "bg-secondary",
                      )}
                    >
                      <Bot
                        className={cn(
                          "h-5 w-5",
                          formData.type === type.value ? "text-primary" : "text-muted-foreground",
                        )}
                      />
                    </div>
                    <div>
                      <p className="font-medium">{type.label}</p>
                      <p className="text-xs text-muted-foreground">{type.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Step 2: Configuration */}
      {step === 2 && (
        <Card>
          <CardHeader>
            <CardTitle>Model Configuration</CardTitle>
            <CardDescription>Choose your model and set parameters</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <Label>AI Model</Label>
              <Select value={formData.model} onValueChange={(value) => setFormData({ ...formData, model: value })}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {models.map((model) => (
                    <SelectItem key={model.value} value={model.value}>
                      <div>
                        <p className="font-medium">{model.label}</p>
                        <p className="text-xs text-muted-foreground">{model.description}</p>
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <Label>Temperature: {formData.temperature[0]}</Label>
                <span className="text-xs text-muted-foreground">
                  {formData.temperature[0] < 0.3 ? "Precise" : formData.temperature[0] > 0.7 ? "Creative" : "Balanced"}
                </span>
              </div>
              <Slider
                value={formData.temperature}
                onValueChange={(value) => setFormData({ ...formData, temperature: value })}
                max={1}
                step={0.1}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="systemPrompt">System Prompt</Label>
              <Textarea
                id="systemPrompt"
                placeholder="You are a helpful AI assistant that..."
                rows={6}
                value={formData.systemPrompt}
                onChange={(e) => setFormData({ ...formData, systemPrompt: e.target.value })}
                className="font-mono text-sm"
              />
              <div className="flex items-center gap-2">
                <Button type="button" variant="outline" size="sm">
                  <Wand2 className="mr-2 h-3 w-3" />
                  Generate with AI
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Step 3: Tools & RAG */}
      {step === 3 && (
        <Card>
          <CardHeader>
            <CardTitle>Tools & Knowledge Base</CardTitle>
            <CardDescription>Enable tools and connect to your knowledge base</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-4">
              <Label>Available Tools</Label>
              <div className="grid gap-3 sm:grid-cols-2">
                {tools.map((tool) => (
                  <div
                    key={tool.id}
                    onClick={() => toggleTool(tool.id)}
                    className={cn(
                      "flex items-center gap-3 rounded-lg border p-4 cursor-pointer transition-colors",
                      formData.tools.includes(tool.id)
                        ? "border-primary bg-primary/5"
                        : "border-border hover:border-primary/50",
                    )}
                  >
                    <div
                      className={cn(
                        "flex h-10 w-10 items-center justify-center rounded-lg",
                        formData.tools.includes(tool.id) ? "bg-primary/10" : "bg-secondary",
                      )}
                    >
                      <tool.icon
                        className={cn(
                          "h-5 w-5",
                          formData.tools.includes(tool.id) ? "text-primary" : "text-muted-foreground",
                        )}
                      />
                    </div>
                    <div>
                      <p className="font-medium">{tool.name}</p>
                      <p className="text-xs text-muted-foreground">{tool.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-4 pt-4 border-t border-border">
              <div className="flex items-center justify-between">
                <div>
                  <Label>RAG Knowledge Base</Label>
                  <p className="text-sm text-muted-foreground">Allow agent to query your documents</p>
                </div>
                <Switch
                  checked={formData.ragEnabled}
                  onCheckedChange={(checked) => setFormData({ ...formData, ragEnabled: checked })}
                />
              </div>

              {formData.ragEnabled && (
                <Select
                  value={formData.vectorIndexId}
                  onValueChange={(value) => setFormData({ ...formData, vectorIndexId: value })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select knowledge base" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="idx_1">Product Documentation</SelectItem>
                    <SelectItem value="idx_2">FAQ Database</SelectItem>
                    <SelectItem value="idx_3">Internal Wiki</SelectItem>
                  </SelectContent>
                </Select>
              )}
            </div>

            <div className="space-y-4 pt-4 border-t border-border">
              <div className="flex items-center justify-between">
                <div>
                  <Label>Scheduled Runs</Label>
                  <p className="text-sm text-muted-foreground">Run this agent on a schedule</p>
                </div>
                <Switch
                  checked={formData.scheduleEnabled}
                  onCheckedChange={(checked) => setFormData({ ...formData, scheduleEnabled: checked })}
                />
              </div>

              {formData.scheduleEnabled && (
                <Select
                  value={formData.scheduleCron}
                  onValueChange={(value) => setFormData({ ...formData, scheduleCron: value })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select schedule" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="0 * * * *">Every hour</SelectItem>
                    <SelectItem value="0 */6 * * *">Every 6 hours</SelectItem>
                    <SelectItem value="0 9 * * *">Daily at 9 AM</SelectItem>
                    <SelectItem value="0 9 * * 1">Weekly on Monday</SelectItem>
                  </SelectContent>
                </Select>
              )}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Navigation Buttons */}
      <div className="flex items-center justify-between">
        <Button variant="outline" onClick={() => setStep(step - 1)} disabled={step === 1}>
          <ChevronLeft className="mr-2 h-4 w-4" />
          Previous
        </Button>

        {step < 3 ? (
          <Button onClick={() => setStep(step + 1)}>
            Next
            <ChevronRight className="ml-2 h-4 w-4" />
          </Button>
        ) : (
          <Button onClick={handleSubmit} disabled={isLoading}>
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Creating Agent...
              </>
            ) : (
              <>
                Create Agent
                <ChevronRight className="ml-2 h-4 w-4" />
              </>
            )}
          </Button>
        )}
      </div>
    </div>
  )
}
