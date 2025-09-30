"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  FileText,
  Award,
  Search,
  Download,
  MessageSquare,
  Eye,
  Calendar,
  MapPin,
  Star,
  Upload,
  BarChart3,
} from "lucide-react"
import { DashboardLayout } from "@/components/dashboard-layout"
import Link from "next/link"
import Image from "next/image"

export default function ImplementorDashboard() {
  const [selectedTheme, setSelectedTheme] = useState("all")
  const [searchQuery, setSearchQuery] = useState("")
  const [user, setUser] = useState<any>(null)

  useEffect(() => {
    const userData = localStorage.getItem("user")
    if (userData) {
      setUser(JSON.parse(userData))
    }
  }, [])

  const [stats, setStats] = useState({
    contentAccessed: 0,
    speechesGenerated: 0,
    totalTokens: 0,
    contributions: 0,
  })

  const thematicAreas = [
    {
      id: 1,
      name: "Malaria Prevention",
      description: "Evidence-informed strategies for malaria control and prevention",
      contentCount: 23,
      color: "bg-red-100 text-red-800",
      image: "/images/malaria-prevention.jpg",
    },
    {
      id: 2,
      name: "HIV/AIDS Treatment",
      description: "Latest evidence on HIV treatment and care protocols",
      contentCount: 18,
      color: "bg-purple-100 text-purple-800",
      image: "/images/hiv-treatment.jpg",
    },
    {
      id: 3,
      name: "Maternal Health",
      description: "Evidence-informed maternal and child health interventions",
      contentCount: 31,
      color: "bg-pink-100 text-pink-800",
      image: "/images/maternal-health.jpg",
    },
    {
      id: 4,
      name: "Nutrition Programs",
      description: "Evidence-informed nutrition intervention strategies",
      contentCount: 15,
      color: "bg-green-100 text-green-800",
      image: "/images/nutrition-program.jpg",
    },
  ]

  const [recentContent, setRecentContent] = useState<any[]>([])

  useEffect(() => {
    const load = async () => {
      try {
        const apiBase = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000"
        const token = typeof window !== "undefined" ? localStorage.getItem("token") : undefined
        
        // Load evidence content
        const contentRes = await fetch(`${apiBase}/api/evidence-content/`, {
          headers: {
            ...(token ? { Authorization: `Bearer ${token}` } : {}),
          },
        })
        const contentData = await contentRes.json()
        if (contentRes.ok && Array.isArray(contentData)) {
          setRecentContent(
            contentData.map((c: any) => ({
              id: c.id,
              title: c.title,
              summary: c.summary,
              theme: c.theme_name,
              author: c.author_name,
              date: new Date(c.created_at).toISOString().slice(0, 10),
              downloads: c.downloads ?? 0,
              rating: 5.0,
              image: c.thumbnail_url || "/images/health-dashboard.jpg",
            })),
          )
        }

        // Load dashboard stats
        const statsRes = await fetch(`${apiBase}/api/dashboard/`, {
          headers: {
            ...(token ? { Authorization: `Bearer ${token}` } : {}),
          },
        })
        const statsData = await statsRes.json()
        if (statsRes.ok) {
          setStats({
            contentAccessed: statsData.briefs_submitted || 0,
            speechesGenerated: statsData.speeches_generated || 0,
            totalTokens: statsData.total_tokens || 0,
            contributions: statsData.briefs_approved || 0,
          })
        }
      } catch (error) {
        console.error("Error loading dashboard data:", error)
      }
    }
    load()
  }, [])

  const recentSpeeches = [
    {
      id: 1,
      title: "Parliamentary Address on Malaria Prevention",
      contentTitle: "Community Health Worker Training Framework",
      date: "2025-01-19",
      language: "English",
      audience: "Parliament",
    },
    {
      id: 2,
      title: "Community Meeting on HIV Testing",
      contentTitle: "Integrated HIV Testing Protocol",
      date: "2025-01-17",
      language: "Swahili",
      audience: "Community Leaders",
    },
  ]

  const getThemeBadge = (theme: string) => {
    const themeData = thematicAreas.find((t) => t.name === theme)
    return (
      <Badge className={themeData?.color || "bg-gray-100 text-gray-800"} variant="secondary">
        {theme}
      </Badge>
    )
  }

  const filteredContent = recentContent.filter((content) => {
    const matchesTheme = selectedTheme === "all" || content.theme === selectedTheme
    const matchesSearch = content.title.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesTheme && matchesSearch
  })

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Welcome Section */}
        <div className="bg-gradient-to-r from-primary to-primary/80 text-white rounded-lg p-6">
          <h1 className="text-2xl font-bold mb-2">
            Welcome back, {user?.title} {user?.firstName} {user?.lastName}
          </h1>
          <p className="opacity-90">
            Access evidence-informed content, generate AI-powered speeches, and implement effective health
            interventions.
          </p>
          <div className="flex items-center mt-4 space-x-4">
            <div className="flex items-center space-x-2">
              <FileText className="w-5 h-5" />
              <span className="font-semibold">{stats.contentAccessed} Content Accessed</span>
            </div>
            <div className="flex items-center space-x-2">
              <MessageSquare className="w-5 h-5" />
              <span>{stats.speechesGenerated} Speeches Generated</span>
            </div>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Content Accessed</p>
                  <p className="text-2xl font-bold text-primary">{stats.contentAccessed}</p>
                </div>
                <FileText className="w-8 h-8 text-secondary" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Speeches Generated</p>
                  <p className="text-2xl font-bold text-primary">{stats.speechesGenerated}</p>
                </div>
                <MessageSquare className="w-8 h-8 text-secondary" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Total Tokens</p>
                  <p className="text-2xl font-bold text-purple-600">{stats.totalTokens}</p>
                </div>
                <Award className="w-8 h-8 text-purple-500" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Contributions</p>
                  <p className="text-2xl font-bold text-green-600">{stats.contributions}</p>
                </div>
                <Upload className="w-8 h-8 text-green-500" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Link href="/speech-generator">
            <Card className="hover:shadow-lg transition-shadow cursor-pointer border-2 hover:border-primary/20">
              <CardContent className="p-6">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                    <MessageSquare className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold">AI Speech Generator</h3>
                    <p className="text-sm text-gray-600">Generate speeches from evidence-informed content</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </Link>

          <Link href="/upload-brief">
            <Card className="hover:shadow-lg transition-shadow cursor-pointer border-2 hover:border-secondary/20">
              <CardContent className="p-6">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center">
                    <Upload className="w-6 h-6 text-secondary" />
                  </div>
                  <div>
                    <h3 className="font-semibold">Upload Content</h3>
                    <p className="text-sm text-gray-600">Share your evidence-informed content</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </Link>

          <Link href="/analytics">
            <Card className="hover:shadow-lg transition-shadow cursor-pointer border-2 hover:border-green-200">
              <CardContent className="p-6">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                    <BarChart3 className="w-6 h-6 text-green-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold">View Analytics</h3>
                    <p className="text-sm text-gray-600">Track your implementation impact</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </Link>
        </div>

        <Tabs defaultValue="content" className="space-y-4">
          <TabsList>
            <TabsTrigger value="content">Browse Content</TabsTrigger>
            <TabsTrigger value="themes">Thematic Areas</TabsTrigger>
            <TabsTrigger value="speeches">My Speeches</TabsTrigger>
          </TabsList>

          <TabsContent value="content" className="space-y-4">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-semibold">Evidence-Informed Content</h2>
              <Link href="/browse-content">
                <Button variant="outline">View All Content</Button>
              </Link>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <Input
                  placeholder="Search evidence-informed content..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
              <Select value={selectedTheme} onValueChange={setSelectedTheme}>
                <SelectTrigger className="w-full sm:w-48">
                  <SelectValue placeholder="Filter by theme" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Themes</SelectItem>
                  {thematicAreas.map((theme) => (
                    <SelectItem key={theme.id} value={theme.name}>
                      {theme.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredContent.map((content) => (
                <Card key={content.id} className="hover:shadow-lg transition-shadow">
                  <div className="relative h-48 w-full">
                    <Image
                      src={content.image || "/placeholder.svg"}
                      alt={content.title}
                      fill
                      className="object-cover rounded-t-lg"
                    />
                  </div>
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between mb-2">
                      {getThemeBadge(content.theme)}
                      <div className="flex items-center space-x-1 text-sm text-gray-500">
                        <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                        <span>{content.rating}</span>
                      </div>
                    </div>
                    <h3 className="font-semibold mb-2 line-clamp-2">{content.title}</h3>
                    <p className="text-sm text-gray-600 mb-3 line-clamp-3">{content.summary}</p>
                    <div className="flex items-center justify-between text-xs text-gray-500 mb-3">
                      <span>By {content.author}</span>
                      <span>{content.date}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-1 text-sm text-gray-500">
                        <Download className="w-4 h-4" />
                        <span>{content.downloads}</span>
                      </div>
                      <div className="flex space-x-2">
                        <Button size="sm" variant="outline">
                          <Eye className="w-4 h-4 mr-1" />
                          View
                        </Button>
                        <Button size="sm" className="bg-primary hover:bg-primary/90">
                          <MessageSquare className="w-4 h-4 mr-1" />
                          Generate Speech
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="themes" className="space-y-4">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-semibold">Thematic Areas</h2>
              <Badge variant="secondary">{thematicAreas.length} Active Themes</Badge>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {thematicAreas.map((theme) => (
                <Card key={theme.id} className="hover:shadow-lg transition-shadow">
                  <div className="relative h-32 w-full">
                    <Image
                      src={theme.image || "/placeholder.svg"}
                      alt={theme.name}
                      fill
                      className="object-cover rounded-t-lg"
                    />
                  </div>
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between mb-2">
                      <Badge className={theme.color} variant="secondary">
                        {theme.name}
                      </Badge>
                      <span className="text-sm text-gray-500">{theme.contentCount} contents</span>
                    </div>
                    <p className="text-sm text-gray-600 mb-3">{theme.description}</p>
                    <Button size="sm" variant="outline" onClick={() => setSelectedTheme(theme.name)} className="w-full">
                      Explore Content
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="speeches" className="space-y-4">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-semibold">My Generated Speeches</h2>
              <Link href="/speech-generator">
                <Button className="bg-primary hover:bg-primary/90">
                  <MessageSquare className="w-4 h-4 mr-2" />
                  Generate New Speech
                </Button>
              </Link>
            </div>

            <div className="space-y-4">
              {recentSpeeches.map((speech) => (
                <Card key={speech.id}>
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <h3 className="font-semibold mb-1">{speech.title}</h3>
                        <p className="text-sm text-gray-600 mb-2">Based on: {speech.contentTitle}</p>
                        <div className="flex items-center space-x-4 text-xs text-gray-500">
                          <div className="flex items-center space-x-1">
                            <Calendar className="w-3 h-3" />
                            <span>{speech.date}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <MapPin className="w-3 h-3" />
                            <span>{speech.audience}</span>
                          </div>
                          <Badge variant="outline" className="text-xs">
                            {speech.language}
                          </Badge>
                        </div>
                      </div>
                      <div className="flex space-x-2">
                        <Button size="sm" variant="outline">
                          <Eye className="w-4 h-4 mr-1" />
                          View
                        </Button>
                        <Button size="sm" variant="outline">
                          <Download className="w-4 h-4 mr-1" />
                          Download
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  )
}
