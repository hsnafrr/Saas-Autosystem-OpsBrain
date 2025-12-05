"use client"

import type React from "react"

import { useState, useCallback } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Upload, LinkIcon, FileText, X, Loader2, CheckCircle2 } from "lucide-react"
import { cn } from "@/lib/utils"

interface DocumentUploaderProps {
  indexId: string
  onComplete: () => void
}

interface UploadedFile {
  name: string
  size: number
  status: "pending" | "uploading" | "processing" | "done" | "error"
  progress: number
}

export function DocumentUploader({ indexId, onComplete }: DocumentUploaderProps) {
  const [files, setFiles] = useState<UploadedFile[]>([])
  const [url, setUrl] = useState("")
  const [isUploading, setIsUploading] = useState(false)
  const [dragActive, setDragActive] = useState(false)

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setDragActive(false)

    const droppedFiles = Array.from(e.dataTransfer.files)
    const newFiles: UploadedFile[] = droppedFiles.map((f) => ({
      name: f.name,
      size: f.size,
      status: "pending",
      progress: 0,
    }))
    setFiles((prev) => [...prev, ...newFiles])
  }, [])

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const selectedFiles = Array.from(e.target.files)
      const newFiles: UploadedFile[] = selectedFiles.map((f) => ({
        name: f.name,
        size: f.size,
        status: "pending",
        progress: 0,
      }))
      setFiles((prev) => [...prev, ...newFiles])
    }
  }

  const removeFile = (index: number) => {
    setFiles((prev) => prev.filter((_, i) => i !== index))
  }

  const handleUpload = async () => {
    setIsUploading(true)

    // Simulate upload progress
    for (let i = 0; i < files.length; i++) {
      setFiles((prev) => prev.map((f, idx) => (idx === i ? { ...f, status: "uploading" } : f)))

      for (let progress = 0; progress <= 100; progress += 20) {
        await new Promise((r) => setTimeout(r, 200))
        setFiles((prev) => prev.map((f, idx) => (idx === i ? { ...f, progress } : f)))
      }

      setFiles((prev) => prev.map((f, idx) => (idx === i ? { ...f, status: "processing" } : f)))

      await new Promise((r) => setTimeout(r, 500))

      setFiles((prev) => prev.map((f, idx) => (idx === i ? { ...f, status: "done" } : f)))
    }

    setIsUploading(false)
    setTimeout(onComplete, 1000)
  }

  const handleUrlImport = async () => {
    if (!url.trim()) return

    setIsUploading(true)
    const newFile: UploadedFile = {
      name: url,
      size: 0,
      status: "uploading",
      progress: 0,
    }
    setFiles([newFile])

    for (let progress = 0; progress <= 100; progress += 10) {
      await new Promise((r) => setTimeout(r, 300))
      setFiles([{ ...newFile, progress }])
    }

    setFiles([{ ...newFile, status: "done", progress: 100 }])
    setIsUploading(false)
    setTimeout(onComplete, 1000)
  }

  const formatSize = (bytes: number) => {
    if (bytes === 0) return "URL"
    if (bytes < 1024) return `${bytes} B`
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
  }

  return (
    <Tabs defaultValue="upload" className="w-full">
      <TabsList className="grid w-full grid-cols-2">
        <TabsTrigger value="upload">
          <Upload className="mr-2 h-4 w-4" />
          Upload Files
        </TabsTrigger>
        <TabsTrigger value="url">
          <LinkIcon className="mr-2 h-4 w-4" />
          Import URL
        </TabsTrigger>
      </TabsList>

      <TabsContent value="upload" className="space-y-4 mt-4">
        {/* Dropzone */}
        <div
          onDragOver={(e) => {
            e.preventDefault()
            setDragActive(true)
          }}
          onDragLeave={() => setDragActive(false)}
          onDrop={handleDrop}
          className={cn(
            "border-2 border-dashed rounded-lg p-8 text-center transition-colors",
            dragActive ? "border-primary bg-primary/5" : "border-border hover:border-primary/50",
          )}
        >
          <Upload className="mx-auto h-10 w-10 text-muted-foreground" />
          <p className="mt-4 text-sm font-medium">
            Drag and drop files here, or{" "}
            <label className="text-primary cursor-pointer hover:underline">
              browse
              <input
                type="file"
                multiple
                accept=".pdf,.docx,.doc,.txt,.md"
                className="hidden"
                onChange={handleFileInput}
              />
            </label>
          </p>
          <p className="mt-1 text-xs text-muted-foreground">Supports PDF, DOCX, TXT, MD (max 50MB per file)</p>
        </div>

        {/* File List */}
        {files.length > 0 && (
          <div className="space-y-2">
            {files.map((file, index) => (
              <div key={index} className="flex items-center justify-between p-3 rounded-lg border border-border">
                <div className="flex items-center gap-3">
                  <FileText className="h-5 w-5 text-muted-foreground" />
                  <div>
                    <p className="text-sm font-medium truncate max-w-[200px]">{file.name}</p>
                    <p className="text-xs text-muted-foreground">{formatSize(file.size)}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  {file.status === "pending" && (
                    <Button variant="ghost" size="icon" className="h-6 w-6" onClick={() => removeFile(index)}>
                      <X className="h-4 w-4" />
                    </Button>
                  )}
                  {file.status === "uploading" && (
                    <div className="flex items-center gap-2">
                      <div className="w-16 h-1.5 bg-secondary rounded-full">
                        <div
                          className="h-1.5 bg-primary rounded-full transition-all"
                          style={{ width: `${file.progress}%` }}
                        />
                      </div>
                      <span className="text-xs text-muted-foreground">{file.progress}%</span>
                    </div>
                  )}
                  {file.status === "processing" && (
                    <div className="flex items-center gap-2 text-primary">
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span className="text-xs">Processing...</span>
                    </div>
                  )}
                  {file.status === "done" && <CheckCircle2 className="h-4 w-4 text-green-500" />}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Upload Button */}
        {files.length > 0 && files.some((f) => f.status === "pending") && (
          <Button className="w-full" onClick={handleUpload} disabled={isUploading}>
            {isUploading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Uploading...
              </>
            ) : (
              <>
                <Upload className="mr-2 h-4 w-4" />
                Upload {files.filter((f) => f.status === "pending").length} files
              </>
            )}
          </Button>
        )}
      </TabsContent>

      <TabsContent value="url" className="space-y-4 mt-4">
        <div className="space-y-2">
          <Label>Website URL</Label>
          <Input
            placeholder="https://docs.example.com/api-reference"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
          />
          <p className="text-xs text-muted-foreground">We&apos;ll crawl the page and extract text content</p>
        </div>

        <Button className="w-full" onClick={handleUrlImport} disabled={!url.trim() || isUploading}>
          {isUploading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Importing...
            </>
          ) : (
            <>
              <LinkIcon className="mr-2 h-4 w-4" />
              Import from URL
            </>
          )}
        </Button>
      </TabsContent>
    </Tabs>
  )
}
