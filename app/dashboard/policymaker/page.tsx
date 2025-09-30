"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { FileText, Download, Search, Award, Calendar, TrendingUp, MessageSquare, Bell, Mic, Volume2 } from "lucide-react"
import Link from "next/link"
import { DashboardLayout } from "@/components/dashboard-layout"

export default function PolicyMakerDashboard() {
  const [selectedTheme, setSelectedTheme] = useState("all")
  const [searchQuery, setSearchQuery] = useState("")
  const [user, setUser] = useState<any | null>(null)
  const [selectedContent, setSelectedContent] = useState<any>(null)
  const [speechLanguage, setSpeechLanguage] = useState("english")
  const [speechAudience, setSpeechAudience] = useState("general")
  const [isGeneratingSpeech, setIsGeneratingSpeech] = useState(false)
  const [speechResult, setSpeechResult] = useState<any>(null)

  useEffect(() => {
    const userData = localStorage.getItem("user")
    if (userData) {
      try {
        setUser(JSON.parse(userData))
      } catch {}
    }
  }, [])

  const generateSpeech = async () => {
    if (!selectedContent) return
    
    setIsGeneratingSpeech(true)
    try {
      const apiBase = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000"
      const token = typeof window !== "undefined" ? localStorage.getItem("token") : undefined
      
      const response = await fetch(`${apiBase}/api/generate-speech-audio/`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        body: JSON.stringify({
          content_id: selectedContent.id,
          language: speechLanguage,
          audience: speechAudience,
        }),
      })
      
      const result = await response.json()
      if (response.ok) {
        setSpeechResult(result)
      } else {
        console.error('Speech generation failed:', result)
      }
    } catch (error) {
      console.error('Error generating speech:', error)
    } finally {
      setIsGeneratingSpeech(false)
    }
  }

  const thematicAreas = [
    { id: "malaria", name: "Malaria", count: 12, color: "bg-red-100 text-red-800" },
    { id: "ntds", name: "NTDs", count: 8, color: "bg-blue-100 text-blue-800" },
    { id: "hiv", name: "HIV/AIDS", count: 15, color: "bg-purple-100 text-purple-800" },
    { id: "maternal", name: "Maternal Health", count: 10, color: "bg-pink-100 text-pink-800" },
    { id: "nutrition", name: "Nutrition", count: 6, color: "bg-green-100 text-green-800" },
    { id: "mental", name: "Mental Health", count: 4, color: "bg-yellow-100 text-yellow-800" },
    { id: "tuberculosis", name: "Tuberculosis", count: 7, color: "bg-orange-100 text-orange-800" },
    { id: "immunization", name: "Immunization", count: 9, color: "bg-indigo-100 text-indigo-800" },
    { id: "wash", name: "WASH", count: 5, color: "bg-cyan-100 text-cyan-800" },
    { id: "onehealth", name: "One Health Society", count: 11, color: "bg-emerald-100 text-emerald-800" },
  ]

  const policyBriefs = [
    {
      id: 1,
      title: "Strengthening Malaria Prevention in Rural Communities",
      theme: "Malaria",
      author: "Dr. Sarah Johnson",
      date: "2025-01-15",
      downloads: 45,
      status: "approved",
      summary:
        "Comprehensive strategies for reducing malaria transmission in rural areas through community-based interventions.",
    },
    {
      id: 2,
      title: "HIV Testing and Treatment Scale-up Strategy",
      theme: "HIV/AIDS",
      author: "Prof. Michael Chen",
      date: "2025-01-12",
      downloads: 67,
      status: "approved",
      summary:
        "Evidence-informed approaches to expanding HIV testing coverage and improving treatment adherence rates.",
    },
    {
      id: 3,
      title: "Maternal Mortality Reduction Framework",
      theme: "Maternal Health",
      author: "Dr. Amina Hassan",
      date: "2025-01-10",
      downloads: 32,
      status: "approved",
      summary: "Evidence-informed interventions to reduce maternal mortality rates through improved prenatal care.",
    },
    {
      id: 4,
      title: "One Health Approach to Zoonotic Disease Prevention",
      theme: "One Health Society",
      author: "Dr. Grace Mwangi",
      date: "2025-01-08",
      downloads: 28,
      status: "approved",
      summary: "Integrated strategies connecting human, animal, and environmental health to prevent zoonotic diseases.",
    },
    {
      id: 5,
      title: "Nutrition Security in Urban Slums",
      theme: "Nutrition",
      author: "Prof. James Ochieng",
      date: "2025-01-05",
      downloads: 41,
      status: "approved",
      summary: "Addressing malnutrition in urban informal settlements through community-based nutrition programs.",
    },
    {
      id: 6,
      title: "Mental Health Integration in Primary Care",
      theme: "Mental Health",
      author: "Dr. Fatima Al-Rashid",
      date: "2025-01-03",
      downloads: 35,
      status: "approved",
      summary: "Strategies for integrating mental health services into primary healthcare systems.",
    },
    {
      id: 7,
      title: "Neglected Tropical Diseases Control Program",
      theme: "NTDs",
      author: "Dr. Robert Kimani",
      date: "2024-12-28",
      downloads: 52,
      status: "approved",
      summary: "Comprehensive approach to controlling and eliminating neglected tropical diseases.",
    },
    {
      id: 8,
      title: "Tuberculosis Contact Tracing Enhancement",
      theme: "Tuberculosis",
      author: "Dr. Maria Santos",
      date: "2024-12-25",
      downloads: 39,
      status: "approved",
      summary: "Improving tuberculosis case detection and treatment outcomes through enhanced contact tracing.",
    },
  ]

  const filteredBriefs = policyBriefs.filter((brief) => {
    const matchesSearch =
      brief.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      brief.author.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesTheme = selectedTheme === "all" || brief.theme.toLowerCase() === selectedTheme
    return matchesSearch && matchesTheme
  })

  const userStats = {
    tokens: 1250,
    briefsAccessed: 23,
    speechesGenerated: 8,
    contributions: 5,
  }

  const displayName = user ? `${user.firstName} ${user.lastName}`.trim() : "Policy Maker"
  const displayTitle = user?.title ? `${user.title} ${displayName}` : displayName

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Welcome Section */}
        <div className="bg-gradient-to-r from-primary to-primary/80 text-white rounded-lg p-6">
          <h1 className="text-2xl font-bold mb-2">Welcome back, {displayTitle}</h1>
          <p className="opacity-90">
            Access evidence-informed policy briefs and generate talking points for informed decision-making from
            multiple sources.
          </p>
          <div className="flex items-center mt-4 space-x-4">
            <div className="flex items-center space-x-2">
              <Award className="w-5 h-5" />
              <span className="font-semibold">{userStats.tokens} Tokens</span>
            </div>
            <div className="flex items-center space-x-2">
              <FileText className="w-5 h-5" />
              <span>{userStats.briefsAccessed} Briefs Accessed</span>
            </div>
            <div className="flex items-center space-x-2">
              <MessageSquare className="w-5 h-5" />
              <span>{userStats.speechesGenerated} Speeches Generated</span>
            </div>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Total Tokens</p>
                  <p className="text-2xl font-bold text-primary">{userStats.tokens}</p>
                </div>
                <Award className="w-8 h-8 text-secondary" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Briefs Accessed</p>
                  <p className="text-2xl font-bold text-primary">{userStats.briefsAccessed}</p>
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
                  <p className="text-2xl font-bold text-primary">{userStats.speechesGenerated}</p>
                </div>
                <MessageSquare className="w-8 h-8 text-secondary" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Available Briefs</p>
                  <p className="text-2xl font-bold text-primary">{policyBriefs.length}</p>
                </div>
                <TrendingUp className="w-8 h-8 text-secondary" />
              </div>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="briefs" className="space-y-4">
          <TabsList>
            <TabsTrigger value="briefs">Policy Briefs ({filteredBriefs.length})</TabsTrigger>
            <TabsTrigger value="themes">Thematic Areas</TabsTrigger>
            <TabsTrigger value="speeches">Speech Generator</TabsTrigger>
            <TabsTrigger value="reminders">Reminders</TabsTrigger>
          </TabsList>

          <TabsContent value="briefs" className="space-y-4">
            {/* Search and Filter */}
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <Input
                  placeholder="Search policy briefs..."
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
                    <SelectItem key={theme.id} value={theme.name.toLowerCase()}>
                      {theme.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Policy Briefs List */}
            <div className="space-y-4">
              {filteredBriefs.map((brief) => (
                <Card key={brief.id} className="hover:shadow-md transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <h3 className="text-lg font-semibold mb-2">{brief.title}</h3>
                        <p className="text-sm text-gray-600 mb-3">{brief.summary}</p>
                        <div className="flex items-center space-x-4 text-sm text-gray-600 mb-3">
                          <span>By {brief.author}</span>
                          <span>•</span>
                          <span>{brief.date}</span>
                          <span>•</span>
                          <span>{brief.downloads} downloads</span>
                        </div>
                        <Badge className="bg-primary/10 text-primary">{brief.theme}</Badge>
                      </div>
                      <div className="flex flex-col space-y-2">
                        <Button size="sm" variant="outline">
                          <Download className="w-4 h-4 mr-2" />
                          Download
                        </Button>
                        <Link href={`/speech-generator?brief=${brief.id}`}>
                          <Button size="sm" className="bg-secondary text-black hover:bg-secondary/90 w-full">
                            Generate Speech
                          </Button>
                        </Link>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {filteredBriefs.length === 0 && (
              <div className="text-center py-8">
                <FileText className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-2">No briefs found</h3>
                <p className="text-gray-600">Try adjusting your search or filter criteria.</p>
              </div>
            )}
          </TabsContent>

          <TabsContent value="themes" className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {thematicAreas.map((theme) => (
                <Card key={theme.id} className="hover:shadow-md transition-shadow cursor-pointer">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-lg font-semibold">{theme.name}</h3>
                      <Badge className={theme.color}>{theme.count} briefs</Badge>
                    </div>
                    <p className="text-sm text-gray-600 mb-4">
                      Access policy briefs and evidence-informed content for {theme.name.toLowerCase()}.
                    </p>
                    <Button size="sm" className="w-full" onClick={() => setSelectedTheme(theme.name.toLowerCase())}>
                      View Briefs
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="speeches" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Mic className="w-5 h-5" />
                  AI Speech Generator with Groq TTS
                </CardTitle>
                <CardDescription>
                  Generate audio speeches from policy briefs in English or Swahili for different audiences.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {/* Content Selection */}
                  <div>
                    <label className="block text-sm font-medium mb-2">Select Policy Brief</label>
                    <Select onValueChange={(value) => {
                      const brief = policyBriefs.find(b => b.id.toString() === value)
                      setSelectedContent(brief)
                    }}>
                      <SelectTrigger>
                        <SelectValue placeholder="Choose a policy brief..." />
                      </SelectTrigger>
                      <SelectContent>
                        {policyBriefs.map((brief) => (
                          <SelectItem key={brief.id} value={brief.id.toString()}>
                            {brief.title} - {brief.theme}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  {selectedContent && (
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <h4 className="font-semibold mb-2">{selectedContent.title}</h4>
                      <p className="text-sm text-gray-600 mb-2">{selectedContent.summary}</p>
                      <div className="flex items-center gap-4 text-xs text-gray-500">
                        <span>Theme: {selectedContent.theme}</span>
                        <span>Author: {selectedContent.author}</span>
                      </div>
                    </div>
                  )}

                  {/* Speech Configuration */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-2">Language</label>
                      <Select value={speechLanguage} onValueChange={setSpeechLanguage}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="english">English</SelectItem>
                          <SelectItem value="swahili">Swahili</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">Audience</label>
                      <Select value={speechAudience} onValueChange={setSpeechAudience}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="parliament">Parliament</SelectItem>
                          <SelectItem value="community">Community</SelectItem>
                          <SelectItem value="general">General Public</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  {/* Generate Button */}
                  <div className="flex justify-center">
                    <Button 
                      onClick={generateSpeech} 
                      disabled={!selectedContent || isGeneratingSpeech}
                      className="flex items-center gap-2"
                    >
                      {isGeneratingSpeech ? (
                        <>
                          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                          Generating Speech...
                        </>
                      ) : (
                        <>
                          <Volume2 className="w-4 h-4" />
                          Generate Audio Speech
                        </>
                      )}
                    </Button>
                  </div>

                  {/* Speech Result */}
                  {speechResult && (
                    <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                      <div className="flex items-center gap-2 mb-2">
                        <Volume2 className="w-5 h-5 text-green-600" />
                        <h4 className="font-semibold text-green-800">Speech Generated Successfully!</h4>
                      </div>
                      <p className="text-sm text-green-700 mb-3">{speechResult.message}</p>
                      <div className="bg-white p-3 rounded border">
                        <p className="text-sm font-medium mb-1">Generated Text:</p>
                        <p className="text-sm text-gray-600 whitespace-pre-wrap">{speechResult.text}</p>
                      </div>
                      <div className="mt-3 flex items-center gap-2 text-xs text-green-600">
                        <span>Audio Size: {speechResult.audio_size} bytes</span>
                        <span>•</span>
                        <span>Language: {speechResult.text.includes('waheshimiwa') ? 'Swahili' : 'English'}</span>
                      </div>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="reminders" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Parliamentary Session Reminders</CardTitle>
                <CardDescription>Stay updated with upcoming sessions and important dates</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center space-x-4 p-4 bg-yellow-50 rounded-lg">
                    <Calendar className="w-8 h-8 text-yellow-600" />
                    <div>
                      <h4 className="font-semibold">Health Committee Meeting</h4>
                      <p className="text-sm text-gray-600">Tomorrow, 2:00 PM - Parliament Building</p>
                    </div>
                    <Button size="sm" variant="outline">
                      View Details
                    </Button>
                  </div>
                  <div className="flex items-center space-x-4 p-4 bg-blue-50 rounded-lg">
                    <Bell className="w-8 h-8 text-blue-600" />
                    <div>
                      <h4 className="font-semibold">Budget Session</h4>
                      <p className="text-sm text-gray-600">Next Week, Monday - Friday</p>
                    </div>
                    <Button size="sm" variant="outline">
                      View Details
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  )
}
