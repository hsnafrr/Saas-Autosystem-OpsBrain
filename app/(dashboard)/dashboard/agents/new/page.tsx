import { AgentForm } from "@/components/agents/agent-form"

export default function NewAgentPage() {
  return (
    <div className="max-w-3xl mx-auto space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Create New Agent</h1>
        <p className="text-muted-foreground">Configure your AI agent with a custom prompt, model, and tools.</p>
      </div>

      {/* Agent Form */}
      <AgentForm />
    </div>
  )
}
