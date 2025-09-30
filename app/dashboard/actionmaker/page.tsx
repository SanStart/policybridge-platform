"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  FileText,
  Download,
  Search,
  Award,
  Calendar,
  TrendingUp,
  MessageSquare,
  Bell,
  Heart,
  Globe,
  Users,
} from "lucide-react"
import Link from "next/link"
import { DashboardLayout } from "@/components/dashboard-layout"
import Image from "next/image"

interface User {
  id: number
  email: string
  firstName: string
  lastName: string
  role: string
  organization: string
  avatar?: string
}

export default function ActionMakerDashboard() {
  const [selectedTheme, setSelectedTheme] = useState("all")
  const [searchQuery, setSearchQuery] = useState("")
  const [user, setUser] = useState<User | null>(null)

  useEffect(() => {
    // Get user data from localStorage
    const userData = localStorage.getItem("user")
    if (userData) {
      try {
        setUser(JSON.parse(userData))
      } catch (error) {
        console.error("Error parsing user data:", error)
      }
    }
  }, [])

  const thematicAreas = [
    {
      id: "malaria",
      name: "Malaria Prevention",
      count: 12,
      color: "bg-red-100 text-red-800",
      icon: "🦟",
      image: "/images/malaria-prevention.jpg",
    },
    {
      id: "ntds",
      name: "Neglected Tropical Diseases",
      count: 8,
      color: "bg-blue-100 text-blue-800",
      icon: "🔬",
      image: "/images/ntd-research.jpg",
    },
    {
      id: "hiv",
      name: "HIV/AIDS",
      count: 15,
      color: "bg-purple-100 text-purple-800",
      icon: "🎗️",
      image: "/images/hiv-treatment.jpg",
    },
    {
      id: "maternal",
      name: "Maternal Health",
      count: 10,
      color: "bg-pink-100 text-pink-800",
      icon: "👶",
      image: "/images/maternal-health.jpg",
    },
    {
      id: "nutrition",
      name: "Nutrition",
      count: 6,
      color: "bg-green-100 text-green-800",
      icon: "🥗",
      image: "/images/nutrition-program.jpg",
    },
    {
      id: "onehealth",
      name: "One Health Society",
      count: 9,
      color: "bg-orange-100 text-orange-800",
      icon: "🌍",
      image: "/images/one-health.jpg",
    },
  ]

  const userStats = {
    tokens: 1250,
    contentAccessed: 23,
    speechesGenerated: 8,
    contributions: 5,
    impactScore: 85,
    monthlyGrowth: 12,
  }

  const evidenceContent = [
    {
      id: 1,
      title: "Strengthening Malaria Prevention in Rural Communities",
      theme: "Malaria",
      author: "Dr. Sarah Johnson",
      date: "2025-01-15",
      downloads: 45,
      status: "approved",
      image: "/images/malaria-prevention.jpg",
      summary:
        "Comprehensive strategy for implementing community-based malaria prevention programs in rural African settings, focusing on bed net distribution and community health worker training.",
    },
    {
      id: 2,
      title: "HIV Testing and Treatment Scale-up Strategy",
      theme: "HIV/AIDS",
      author: "Prof. Michael Chen",
      date: "2025-01-12",
      downloads: 67,
      status: "approved",
      image: "/images/hiv-treatment.jpg",
      summary:
        "Evidence-informed approach to scaling up HIV testing and treatment services, including community-based testing models and treatment adherence strategies.",
    },
    {
      id: 3,
      title: "One Health Approach to Zoonotic Disease Prevention",
      theme: "One Health Society",
      author: "Dr. Amina Hassan",
      date: "2025-01-10",
      downloads: 32,
      status: "approved",
      image: "/images/one-health.jpg",
      summary:
        "Integrated framework for preventing zoonotic diseases through collaboration between human, animal, and environmental health sectors.",
    },
    {
      id: 4,
      title: "Maternal Health Service Delivery Optimization",
      theme: "Maternal Health",
      author: "Dr. Grace Mwangi",
      date: "2025-01-08",
      downloads: 28,
      status: "approved",
      image: "/images/maternal-health.jpg",
      summary:
        "Best practices for improving maternal health outcomes through enhanced service delivery models and community engagement strategies.",
    },
    {
      id: 5,
      title: "Community Nutrition Program Implementation",
      theme: "Nutrition",
      author: "Dr. James Ochieng",
      date: "2025-01-05",
      downloads: 19,
      status: "approved",
      image: "/images/nutrition-program.jpg",
      summary:
        "Evidence-informed guidelines for implementing community nutrition programs targeting malnutrition in children under five years.",
    },
  ]

  const displayName = user ? `${user.firstName} ${user.lastName}`.trim() : "Action Maker"
  const displayTitle = `Dr. ${displayName}`

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Welcome Section */}
        <div className="relative overflow-hidden rounded-xl">
          <div className="absolute inset-0 bg-gradient-to-r from-primary to-primary/80"></div>
          <div className="absolute inset-0 bg-black/20"></div>
          <div className="relative p-8 text-white">
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <h1 className="text-3xl font-bold mb-2">Welcome back, {displayTitle}! 👋</h1>
                <p className="text-lg opacity-90 mb-2">
                  Ready to access evidence-informed content and generate impactful health actions?
                </p>
                {user?.organization && (
                  <p className="text-sm opacity-75 flex items-center">
                    <Globe className="w-4 h-4 mr-2" />
                    {user.organization}
                  </p>
                )}
                <div className="flex items-center mt-4 space-x-6">
                  <div className="flex items-center space-x-2">
                    <Award className="w-5 h-5" />
                    <span className="font-semibold">{userStats.tokens} Tokens</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <FileText className="w-5 h-5" />
                    <span>{userStats.contentAccessed} Content Accessed</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <TrendingUp className="w-5 h-5" />
                    <span>{userStats.impactScore}% Impact Score</span>
                  </div>
                </div>
              </div>
              <div className="hidden lg:block">
                <Image
                  src="/images/health-dashboard.jpg"
                  alt="Health Dashboard"
                  width={120}
                  height={120}
                  className="opacity-80 animate-float rounded-lg"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card className="card-hover border-0 shadow-lg">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Total Tokens</p>
                  <p className="text-3xl font-bold text-primary">{userStats.tokens}</p>
                  <p className="text-xs text-green-600 flex items-center mt-1">
                    <TrendingUp className="w-3 h-3 mr-1" />+{userStats.monthlyGrowth}% this month
                  </p>
                </div>
                <div className="w-12 h-12 bg-gradient-to-br from-secondary to-secondary/80 rounded-xl flex items-center justify-center">
                  <Award className="w-6 h-6 text-black" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="card-hover border-0 shadow-lg">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Content Accessed</p>
                  <p className="text-3xl font-bold text-primary">{userStats.contentAccessed}</p>
                  <p className="text-xs text-blue-600 flex items-center mt-1">
                    <FileText className="w-3 h-3 mr-1" />
                    High engagement
                  </p>
                </div>
                <div className="w-12 h-12 bg-gradient-to-br from-primary to-primary/80 rounded-xl flex items-center justify-center">
                  <FileText className="w-6 h-6 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="card-hover border-0 shadow-lg">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Speeches Generated</p>
                  <p className="text-3xl font-bold text-primary">{userStats.speechesGenerated}</p>
                  <p className="text-xs text-purple-600 flex items-center mt-1">
                    <MessageSquare className="w-3 h-3 mr-1" />
                    AI-powered
                  </p>
                </div>
                <div className="w-12 h-12 bg-gradient-to-br from-secondary to-secondary/80 rounded-xl flex items-center justify-center">
                  <MessageSquare className="w-6 h-6 text-black" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="card-hover border-0 shadow-lg">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Impact Score</p>
                  <p className="text-3xl font-bold text-primary">{userStats.impactScore}%</p>
                  <p className="text-xs text-green-600 flex items-center mt-1">
                    <TrendingUp className="w-3 h-3 mr-1" />
                    Excellent rating
                  </p>
                </div>
                <div className="w-12 h-12 bg-gradient-to-br from-primary to-primary/80 rounded-xl flex items-center justify-center">
                  <TrendingUp className="w-6 h-6 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="evidence" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4 bg-gray-100 p-1 rounded-xl">
            <TabsTrigger value="evidence" className="rounded-lg">
              📚 Evidence Hub
            </TabsTrigger>
            <TabsTrigger value="themes" className="rounded-lg">
              🎯 Thematic Areas
            </TabsTrigger>
            <TabsTrigger value="speeches" className="rounded-lg">
              🎤 AI Speech Generator
            </TabsTrigger>
            <TabsTrigger value="reminders" className="rounded-lg">
              📅 Action Reminders
            </TabsTrigger>
          </TabsList>

          <TabsContent value="evidence" className="space-y-6">
            {/* Search and Filter */}
            <Card className="border-0 shadow-lg">
              <CardContent className="p-6">
                <div className="flex flex-col sm:flex-row gap-4">
                  <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <Input
                      placeholder="Search evidence-informed content..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-12 h-12 border-gray-300 focus:border-primary focus:ring-primary"
                    />
                  </div>
                  <Select value={selectedTheme} onValueChange={setSelectedTheme}>
                    <SelectTrigger className="w-full sm:w-64 h-12 border-gray-300 focus:border-primary">
                      <SelectValue placeholder="Filter by theme" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Themes</SelectItem>
                      {thematicAreas.map((theme) => (
                        <SelectItem key={theme.id} value={theme.id}>
                          {theme.icon} {theme.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>

            {/* Evidence-Informed Content List */}
            <div className="grid gap-6">
              {evidenceContent.map((content) => (
                <Card key={content.id} className="card-hover border-0 shadow-lg overflow-hidden">
                  <div className="flex flex-col md:flex-row">
                    <div className="md:w-1/3 relative">
                      <Image
                        src={content.image || "/placeholder.svg"}
                        alt={content.title}
                        width={400}
                        height={250}
                        className="w-full h-48 md:h-full object-cover"
                      />
                      <div className="absolute top-4 left-4">
                        <Badge
                          className={`${thematicAreas.find((t) => t.name.includes(content.theme.split("/")[0]))?.color || "bg-gray-100 text-gray-800"} border shadow-sm`}
                        >
                          {content.theme}
                        </Badge>
                      </div>
                    </div>
                    <CardContent className="md:w-2/3 p-6">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <h3 className="text-xl font-semibold mb-3 text-gray-900 leading-tight">{content.title}</h3>
                          <p className="text-sm text-gray-600 mb-4 leading-relaxed">{content.summary}</p>
                          <div className="flex items-center space-x-4 text-sm text-gray-600 mb-4">
                            <span className="flex items-center">
                              <Users className="w-4 h-4 mr-1" />
                              By {content.author}
                            </span>
                            <span>•</span>
                            <span>{content.date}</span>
                            <span>•</span>
                            <span className="flex items-center">
                              <Download className="w-4 h-4 mr-1" />
                              {content.downloads} downloads
                            </span>
                          </div>
                        </div>
                        <div className="flex flex-col space-y-2 ml-4">
                          <Button
                            size="sm"
                            variant="outline"
                            className="border-primary text-primary hover:bg-primary hover:text-white bg-transparent"
                          >
                            <Download className="w-4 h-4 mr-2" />
                            Download
                          </Button>
                          <Link href={`/speech-generator?content=${content.id}`}>
                            <Button size="sm" className="bg-secondary text-black hover:bg-secondary/90 w-full">
                              <MessageSquare className="w-4 h-4 mr-2" />
                              Generate Speech
                            </Button>
                          </Link>
                        </div>
                      </div>
                    </CardContent>
                  </div>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="themes" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {thematicAreas.map((theme) => (
                <Card key={theme.id} className="card-hover border-0 shadow-lg cursor-pointer group overflow-hidden">
                  <div className="relative h-32">
                    <Image
                      src={theme.image || "/placeholder.svg"}
                      alt={theme.name}
                      width={400}
                      height={200}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-black/40 group-hover:bg-black/30 transition-colors"></div>
                    <div className="absolute top-4 left-4">
                      <div className="text-2xl bg-white/90 rounded-full w-10 h-10 flex items-center justify-center">
                        {theme.icon}
                      </div>
                    </div>
                    <div className="absolute top-4 right-4">
                      <Badge className={`${theme.color} border shadow-sm`}>{theme.count} items</Badge>
                    </div>
                  </div>
                  <CardContent className="p-6">
                    <h3 className="text-lg font-semibold group-hover:text-primary transition-colors mb-3">
                      {theme.name}
                    </h3>
                    <p className="text-sm text-gray-600 mb-4 leading-relaxed">
                      Access evidence-informed content and resources for {theme.name.toLowerCase()}.
                    </p>
                    {theme.id === "onehealth" && (
                      <div className="flex items-center mb-4 p-2 bg-orange-50 rounded-lg">
                        <Heart className="w-4 h-4 text-primary mr-2" />
                        <span className="text-xs text-primary font-medium">One Health Society Focus Area</span>
                      </div>
                    )}
                    <Button
                      size="sm"
                      className="w-full group-hover:bg-primary group-hover:text-white transition-colors"
                    >
                      Explore Content
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="speeches" className="space-y-6">
            <Card className="border-0 shadow-lg">
              <CardHeader className="text-center pb-4">
                <div className="w-16 h-16 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center mx-auto mb-4">
                  <MessageSquare className="w-8 h-8 text-white" />
                </div>
                <CardTitle className="text-2xl">AI-Powered Speech Generator</CardTitle>
                <CardDescription className="text-lg">
                  Transform evidence-informed content into compelling speeches and presentations using advanced AI
                  technology
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-6 mb-8">
                  <div className="space-y-4">
                    <h4 className="font-semibold text-lg">✨ Features:</h4>
                    <ul className="space-y-2 text-sm text-gray-600">
                      <li className="flex items-center">
                        <div className="w-2 h-2 bg-primary rounded-full mr-3"></div>
                        Multi-language support (English & Swahili)
                      </li>
                      <li className="flex items-center">
                        <div className="w-2 h-2 bg-primary rounded-full mr-3"></div>
                        Audience-specific tone adaptation
                      </li>
                      <li className="flex items-center">
                        <div className="w-2 h-2 bg-primary rounded-full mr-3"></div>
                        Evidence-informed content integration
                      </li>
                      <li className="flex items-center">
                        <div className="w-2 h-2 bg-primary rounded-full mr-3"></div>
                        Customizable speech length
                      </li>
                    </ul>
                  </div>
                  <div className="space-y-4">
                    <h4 className="font-semibold text-lg">🎯 Perfect for:</h4>
                    <ul className="space-y-2 text-sm text-gray-600">
                      <li className="flex items-center">
                        <div className="w-2 h-2 bg-secondary rounded-full mr-3"></div>
                        Policy presentations
                      </li>
                      <li className="flex items-center">
                        <div className="w-2 h-2 bg-secondary rounded-full mr-3"></div>
                        Community health talks
                      </li>
                      <li className="flex items-center">
                        <div className="w-2 h-2 bg-secondary rounded-full mr-3"></div>
                        Conference presentations
                      </li>
                      <li className="flex items-center">
                        <div className="w-2 h-2 bg-secondary rounded-full mr-3"></div>
                        Training sessions
                      </li>
                    </ul>
                  </div>
                </div>
                <div className="text-center">
                  <Link href="/speech-generator">
                    <Button
                      size="lg"
                      className="bg-gradient-to-r from-primary to-secondary text-white hover:shadow-lg transition-all duration-200"
                    >
                      <MessageSquare className="w-5 h-5 mr-2" />
                      Start AI Speech Generator
                    </Button>
                  </Link>
                  <div className="flex items-center justify-center mt-4 space-x-4">
                    <Badge variant="outline" className="text-xs">
                      🌍 English Support
                    </Badge>
                    <Badge variant="outline" className="text-xs">
                      🇹🇿 Swahili Support
                    </Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="reminders" className="space-y-6">
            <Card className="border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Calendar className="w-6 h-6 mr-3 text-primary" />
                  Health Action Reminders
                </CardTitle>
                <CardDescription>Stay updated with upcoming health actions and important dates</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center space-x-4 p-4 bg-gradient-to-r from-yellow-50 to-orange-50 rounded-lg border border-yellow-200">
                    <div className="w-12 h-12 bg-yellow-500 rounded-full flex items-center justify-center">
                      <Calendar className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-semibold text-gray-900">Health Committee Meeting</h4>
                      <p className="text-sm text-gray-600">Tomorrow, 2:00 PM - Ministry of Health</p>
                      <p className="text-xs text-yellow-700 mt-1">High Priority</p>
                    </div>
                    <Button
                      size="sm"
                      variant="outline"
                      className="border-yellow-500 text-yellow-700 hover:bg-yellow-500 hover:text-white bg-transparent"
                    >
                      View Details
                    </Button>
                  </div>

                  <div className="flex items-center space-x-4 p-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg border border-blue-200">
                    <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center">
                      <Bell className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-semibold text-gray-900">One Health Society Conference</h4>
                      <p className="text-sm text-gray-600">Next Week, Monday - Friday</p>
                      <p className="text-xs text-blue-700 mt-1">International Event</p>
                    </div>
                    <Button
                      size="sm"
                      variant="outline"
                      className="border-blue-500 text-blue-700 hover:bg-blue-500 hover:text-white bg-transparent"
                    >
                      Register
                    </Button>
                  </div>

                  <div className="flex items-center space-x-4 p-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg border border-green-200">
                    <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center">
                      <Heart className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-semibold text-gray-900">Community Health Workshop</h4>
                      <p className="text-sm text-gray-600">January 30, 9:00 AM - Community Center</p>
                      <p className="text-xs text-green-700 mt-1">Local Initiative</p>
                    </div>
                    <Button
                      size="sm"
                      variant="outline"
                      className="border-green-500 text-green-700 hover:bg-green-500 hover:text-white bg-transparent"
                    >
                      Join Event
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
