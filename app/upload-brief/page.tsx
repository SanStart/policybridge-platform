"use client"

import type React from "react"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ArrowLeft, Upload, FileText } from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useToast } from "@/hooks/use-toast"

export default function UploadBriefPage() {
  const [formData, setFormData] = useState({
    title: "",
    summary: "",
    content: "",
    themeId: "",
    fileUrl: "",
  })
  const [file, setFile] = useState<File | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()
  const { toast } = useToast()

  const [thematicAreas, setThematicAreas] = useState<{ id: string; name: string }[]>([])
  const [themesLoading, setThemesLoading] = useState(true)

  useEffect(() => {
    const loadThemes = async () => {
      try {
        const apiBase = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000"
        const token = typeof window !== "undefined" ? localStorage.getItem("token") : undefined
        const res = await fetch(`${apiBase}/api/thematic-areas/`, {
          headers: {
            "Content-Type": "application/json",
            ...(token ? { Authorization: `Bearer ${token}` } : {}),
          },
        })
        const data = await res.json()
        if (res.ok && Array.isArray(data)) {
          setThematicAreas(data.map((t: any) => ({ id: String(t.id), name: t.name })))
        }
      } catch (e) {
        // ignore, will keep empty
      } finally {
        setThemesLoading(false)
      }
    }
    loadThemes()
  }, [])

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!formData.title || !formData.summary || !formData.content || !formData.themeId) {
      toast({
        title: "Missing Information",
        description: "Please fill in all required fields.",
        variant: "destructive",
      })
      return
    }

    setIsLoading(true)

    try {
      const apiBase = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000"
      const token = typeof window !== "undefined" ? localStorage.getItem("token") : undefined

      const body = new FormData()
      body.append("title", formData.title)
      body.append("summary", formData.summary)
      body.append("content", formData.content)
      // backend expects "theme" as FK id
      body.append("theme", formData.themeId)
      if (file) body.append("file", file)
      if (formData.fileUrl) body.append("fileUrl", formData.fileUrl)

      const response = await fetch(`${apiBase}/api/evidence-content/submit/`, {
        method: "POST",
        headers: {
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        body,
      })

      const data = await response.json()

      if (response.ok) {
        toast({
          title: "Content Submitted Successfully",
          description: "Your evidence-informed content has been submitted for review.",
        })
        router.push("/dashboard/collaborator")
      } else {
        toast({
          title: "Submission Failed",
          description: data.error || "Failed to submit content",
          variant: "destructive",
        })
      }
    } catch (error) {
      toast({
        title: "Submission Failed",
        description: "Network error. Please try again.",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Link href="/dashboard/collaborator" className="flex items-center text-primary hover:text-primary/80">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Dashboard
            </Link>
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <Upload className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-primary">Upload Evidence Brief</h1>
                <p className="text-sm text-gray-600">Bridge Global Health Evidence</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center">
                <FileText className="w-5 h-5 mr-2" />
                Submit Evidence-Informed Content
              </CardTitle>
              <CardDescription>
                Upload your research and evidence-informed content for review and publication on the Bridgh platform
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="title">Title *</Label>
                  <Input
                    id="title"
                    placeholder="Enter the title of your evidence-informed content"
                    value={formData.title}
                    onChange={(e) => handleInputChange("title", e.target.value)}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="themeId">Thematic Area *</Label>
                  <Select value={formData.themeId} onValueChange={(value) => handleInputChange("themeId", value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select thematic area" />
                    </SelectTrigger>
                    <SelectContent>
                      {themesLoading ? (
                        <SelectItem value="loading" disabled>
                          Loading...
                        </SelectItem>
                      ) : thematicAreas.length === 0 ? (
                        <SelectItem value="none" disabled>
                          No thematic areas available
                        </SelectItem>
                      ) : (
                        thematicAreas.map((theme) => (
                          <SelectItem key={theme.id} value={theme.id}>
                            {theme.name}
                          </SelectItem>
                        ))
                      )}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="summary">Executive Summary *</Label>
                  <Textarea
                    id="summary"
                    placeholder="Provide a brief summary of your evidence-informed content (2-3 sentences)"
                    value={formData.summary}
                    onChange={(e) => handleInputChange("summary", e.target.value)}
                    rows={3}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="content">Full Content *</Label>
                  <Textarea
                    id="content"
                    placeholder="Enter the full content of your evidence-informed brief, including methodology, findings, and recommendations"
                    value={formData.content}
                    onChange={(e) => handleInputChange("content", e.target.value)}
                    rows={12}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="file">Upload Supporting Document (PDF/Doc)</Label>
                  <Input id="file" type="file" accept=".pdf,.doc,.docx" onChange={(e) => setFile(e.target.files?.[0] || null)} />
                  <p className="text-sm text-gray-600">You can also provide a URL below if preferred.</p>
                  <Input
                    id="fileUrl"
                    type="url"
                    placeholder="https://example.com/document.pdf"
                    value={formData.fileUrl}
                    onChange={(e) => handleInputChange("fileUrl", e.target.value)}
                  />
                </div>

                <div className="flex space-x-4">
                  <Button type="submit" className="bg-primary hover:bg-primary/90 flex-1" disabled={isLoading}>
                    {isLoading ? (
                      <>
                        <Upload className="w-4 h-4 mr-2 animate-pulse" />
                        Submitting...
                      </>
                    ) : (
                      <>
                        <Upload className="w-4 h-4 mr-2" />
                        Submit for Review
                      </>
                    )}
                  </Button>
                  <Button type="button" variant="outline" onClick={() => router.back()}>
                    Cancel
                  </Button>
                </div>

                <div className="bg-blue-50 p-4 rounded-lg">
                  <h4 className="font-semibold text-blue-900 mb-2">Submission Guidelines</h4>
                  <ul className="text-sm text-blue-800 space-y-1">
                    <li>• Ensure your content is evidence-informed and includes credible sources</li>
                    <li>• Content will be reviewed by expert reviewers before publication</li>
                    <li>• You will receive notifications about the review status</li>
                    <li>• Approved content will be available to action makers and other users</li>
                  </ul>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
