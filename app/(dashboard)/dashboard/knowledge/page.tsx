import { Button } from "@/components/ui/button"
import { Plus } from "lucide-react"
import { KnowledgeBaseList } from "@/components/knowledge/knowledge-base-list"
import { KnowledgeStats } from "@/components/knowledge/knowledge-stats"

export default function KnowledgePage() {
  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Knowledge Base</h1>
          <p className="text-muted-foreground">Upload documents and build vector indexes for RAG-powered agents.</p>
        </div>
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          New Index
        </Button>
      </div>

      {/* Stats */}
      <KnowledgeStats />

      {/* Knowledge Base List */}
      <KnowledgeBaseList />
    </div>
  )
}
