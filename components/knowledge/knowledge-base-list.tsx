"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Database, FileText, Upload, Search, CheckCircle2, Clock } from "lucide-react"
import { cn } from "@/lib/utils"
import { DocumentUploader } from "./document-uploader"
import { QueryTester } from "./query-tester"

const indexes = [
  {
    id: "idx_1",
    name: "Product Documentation",
    description: "Product manuals, guides, and API documentation",
    status: "ready",
    documents: 45,
    chunks: 4567,
    tokens: 890000,
    lastUpdated: "2 hours ago",
    usedByAgents: 3,
  },
  {
    id: "idx_2",
    name: "FAQ Database",
    description: "Customer frequently asked questions",
    status: "ready",
    documents: 23,
    chunks: 1234,
    tokens: 234000,
    lastUpdated: "1 day ago",
    usedByAgents: 2,
  },
  {
    id: "idx_3",
    name: "Internal Wiki",
    description: "Company policies and procedures",
    status: "processing",
    documents: 67,
    chunks: 5678,
    tokens: 1200000,
    lastUpdated: "Just now",
    usedByAgents: 1,
    progress: 65,
  },
  {
    id: "idx_4",
    name: "Support Tickets",
    description: "Historical support ticket resolutions",
    status: "ready",
    documents: 21,
    chunks: 987,
    tokens: 145000,
    lastUpdated: "3 days ago",
    usedByAgents: 1,
  },
]

export function KnowledgeBaseList() {
  const [selectedIndex, setSelectedIndex] = useState<string | null>(null)
  const [showUploader, setShowUploader] = useState(false)
  const [showQuery, setShowQuery] = useState(false)

  return (
    <div className="space-y-4">
      {indexes.map((index) => (
        <Card key={index.id} className="hover:border-primary/50 transition-colors">
          <CardContent className="p-6">
            <div className="flex items-start justify-between">
              <div className="flex items-start gap-4">
                <div
                  className={cn(
                    "flex h-12 w-12 items-center justify-center rounded-lg",
                    index.status === "ready"
                      ? "bg-green-500/10 text-green-500"
                      : index.status === "processing"
                        ? "bg-primary/10 text-primary"
                        : "bg-muted",
                  )}
                >
                  <Database className="h-6 w-6" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-semibold">{index.name}</h3>
                    <Badge variant={index.status === "ready" ? "default" : "secondary"}>
                      {index.status === "ready" && <CheckCircle2 className="mr-1 h-3 w-3" />}
                      {index.status === "processing" && <Clock className="mr-1 h-3 w-3 animate-spin" />}
                      {index.status}
                    </Badge>
                  </div>
                  <p className="mt-1 text-sm text-muted-foreground">{index.description}</p>

                  {index.status === "processing" && (
                    <div className="mt-3 w-64">
                      <Progress value={index.progress} className="h-1.5" />
                      <p className="mt-1 text-xs text-muted-foreground">Processing... {index.progress}%</p>
                    </div>
                  )}

                  <div className="mt-3 flex items-center gap-4 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <FileText className="h-3 w-3" />
                      {index.documents} docs
                    </span>
                    <span>{index.chunks.toLocaleString()} chunks</span>
                    <span>{(index.tokens / 1000).toFixed(0)}K tokens</span>
                    <span>Updated {index.lastUpdated}</span>
                    <span className="text-primary">{index.usedByAgents} agents</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <Dialog
                  open={showQuery && selectedIndex === index.id}
                  onOpenChange={(open) => {
                    setShowQuery(open)
                    if (open) setSelectedIndex(index.id)
                  }}
                >
                  <DialogTrigger asChild>
                    <Button variant="outline" size="sm" disabled={index.status !== "ready"}>
                      <Search className="mr-2 h-3 w-3" />
                      Test Query
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-2xl">
                    <DialogHeader>
                      <DialogTitle>Test Query - {index.name}</DialogTitle>
                      <DialogDescription>Test semantic search against this knowledge base</DialogDescription>
                    </DialogHeader>
                    <QueryTester indexId={index.id} />
                  </DialogContent>
                </Dialog>

                <Dialog
                  open={showUploader && selectedIndex === index.id}
                  onOpenChange={(open) => {
                    setShowUploader(open)
                    if (open) setSelectedIndex(index.id)
                  }}
                >
                  <DialogTrigger asChild>
                    <Button size="sm">
                      <Upload className="mr-2 h-3 w-3" />
                      Upload
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-xl">
                    <DialogHeader>
                      <DialogTitle>Upload Documents - {index.name}</DialogTitle>
                      <DialogDescription>Add documents to this knowledge base</DialogDescription>
                    </DialogHeader>
                    <DocumentUploader indexId={index.id} onComplete={() => setShowUploader(false)} />
                  </DialogContent>
                </Dialog>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
