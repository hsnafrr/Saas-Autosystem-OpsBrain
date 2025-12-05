"use client"

import { useState } from "react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Search, Filter, LayoutGrid, List } from "lucide-react"
import { cn } from "@/lib/utils"

export function AgentFilters() {
  const [view, setView] = useState<"grid" | "list">("grid")

  return (
    <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
      <div className="flex gap-2 flex-1 max-w-md">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input type="search" placeholder="Search agents..." className="pl-10" />
        </div>
        <Button variant="outline" size="icon">
          <Filter className="h-4 w-4" />
        </Button>
      </div>

      <div className="flex items-center gap-2">
        <div className="flex items-center rounded-lg border border-border p-1">
          <button
            onClick={() => setView("grid")}
            className={cn("p-1.5 rounded", view === "grid" ? "bg-secondary" : "hover:bg-secondary/50")}
          >
            <LayoutGrid className="h-4 w-4" />
          </button>
          <button
            onClick={() => setView("list")}
            className={cn("p-1.5 rounded", view === "list" ? "bg-secondary" : "hover:bg-secondary/50")}
          >
            <List className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  )
}
