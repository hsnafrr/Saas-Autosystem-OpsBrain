"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent } from "@/components/ui/card"
import { Search, Loader2, FileText, Hash } from "lucide-react"
import { cn } from "@/lib/utils"

interface QueryTesterProps {
  indexId: string
}

interface SearchResult {
  content: string
  score: number
  documentName: string
  chunkIndex: number
}

export function QueryTester({ indexId }: QueryTesterProps) {
  const [query, setQuery] = useState("")
  const [isSearching, setIsSearching] = useState(false)
  const [results, setResults] = useState<SearchResult[]>([])

  const handleSearch = async () => {
    if (!query.trim()) return

    setIsSearching(true)

    // Simulate search
    await new Promise((r) => setTimeout(r, 1000))

    setResults([
      {
        content:
          "To reset your password, navigate to Settings > Security > Change Password. Enter your current password and then your new password twice to confirm. Click 'Update Password' to save the changes.",
        score: 0.92,
        documentName: "User Guide.pdf",
        chunkIndex: 45,
      },
      {
        content:
          "If you've forgotten your password, click the 'Forgot Password' link on the login page. Enter your email address and we'll send you a reset link that expires in 24 hours.",
        score: 0.87,
        documentName: "FAQ.docx",
        chunkIndex: 12,
      },
      {
        content:
          "Password requirements: minimum 8 characters, at least one uppercase letter, one lowercase letter, one number, and one special character. Passwords expire every 90 days for security.",
        score: 0.78,
        documentName: "Security Policy.md",
        chunkIndex: 8,
      },
    ])

    setIsSearching(false)
  }

  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <Textarea
          placeholder="Enter your search query..."
          rows={3}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault()
              handleSearch()
            }
          }}
        />
        <Button onClick={handleSearch} disabled={!query.trim() || isSearching}>
          {isSearching ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Searching...
            </>
          ) : (
            <>
              <Search className="mr-2 h-4 w-4" />
              Search
            </>
          )}
        </Button>
      </div>

      {results.length > 0 && (
        <div className="space-y-3">
          <p className="text-sm text-muted-foreground">Found {results.length} relevant chunks</p>
          {results.map((result, index) => (
            <Card key={index}>
              <CardContent className="p-4">
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <FileText className="h-3 w-3" />
                    <span>{result.documentName}</span>
                    <span>•</span>
                    <Hash className="h-3 w-3" />
                    <span>Chunk {result.chunkIndex}</span>
                  </div>
                  <div
                    className={cn(
                      "px-2 py-0.5 rounded text-xs font-medium",
                      result.score >= 0.9
                        ? "bg-green-500/10 text-green-500"
                        : result.score >= 0.8
                          ? "bg-yellow-500/10 text-yellow-500"
                          : "bg-muted text-muted-foreground",
                    )}
                  >
                    {(result.score * 100).toFixed(0)}% match
                  </div>
                </div>
                <p className="text-sm">{result.content}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
