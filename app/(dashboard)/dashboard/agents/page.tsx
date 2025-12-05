import { Button } from "@/components/ui/button"
import { Plus } from "lucide-react"
import Link from "next/link"
import { AgentList } from "@/components/agents/agent-list"
import { AgentFilters } from "@/components/agents/agent-filters"

export default function AgentsPage() {
  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">AI Agents</h1>
          <p className="text-muted-foreground">Create and manage your AI agents for various tasks.</p>
        </div>
        <Link href="/dashboard/agents/new">
          <Button>
            <Plus className="mr-2 h-4 w-4" />
            New Agent
          </Button>
        </Link>
      </div>

      {/* Filters */}
      <AgentFilters />

      {/* Agent List */}
      <AgentList />
    </div>
  )
}
