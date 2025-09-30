"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { FileText, Upload, Eye, CheckCircle, XCircle, Clock, TrendingUp, Users, Award, Globe, Bell } from "lucide-react"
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
}

export default function CollaboratorDashboard() {
  const [user, setUser] = useState<User | null>(null)

  useEffect(() => {
    // Get user data from localStorage
    const userData = localStorage.getItem("user")
    if (userData) {
      setUser(JSON.parse(userData))
    }
  }, [])

  const userStats = {
    briefsSubmitted: 12,
    briefsApproved: 8,
    briefsUsedByMPs: 15,
    impactScore: 85,
  }

  const myBriefs = [
    {
      id: 1,
      title: "Strengthening Malaria Prevention in Rural Communities",
      theme: "Malaria",
      status: "approved",
      submittedDate: "2025-01-15",
      reviewedDate: "2025-01-18",
      downloads: 45,
      mpUsage: 3,
      image: "/images/malaria-prevention.jpg",
      summary:
        "Comprehensive strategy for implementing community-based malaria prevention programs in rural African settings.",
    },
    {
      id: 2,
      title: "Community Health Worker Training Framework",
      theme: "Health Systems",
      status: "pending",
      submittedDate: "2025-01-20",
      reviewedDate: null,
      downloads: 0,
      mpUsage: 0,
      image: "/images/health-dashboard.jpg",
      summary: "Standardized training curriculum for community health workers in primary healthcare delivery.",
    },
    {
      id: 3,
      title: "Digital Health Records Implementation Guide",
      theme: "Health Technology",
      status: "revision_requested",
      submittedDate: "2025-01-12",
      reviewedDate: "2025-01-16",
      downloads: 0,
      mpUsage: 0,
      image: "/images/health-dashboard.jpg",
      summary: "Step-by-step guide for implementing digital health record systems in resource-limited settings.",
    },
    {
      id: 4,
      title: "Maternal Health Service Integration Model",
      theme: "Maternal Health",
      status: "approved",
      submittedDate: "2025-01-10",
      reviewedDate: "2025-01-14",
      downloads: 22,
      mpUsage: 2,
      image: "/images/maternal-health.jpg",
      summary: "Evidence-informed model for integrating maternal health services across different healthcare levels.",
    },
    {
      id: 5,
      title: "Nutrition Program Monitoring and Evaluation",
      theme: "Nutrition",
      status: "approved",
      submittedDate: "2025-01-08",
      reviewedDate: "2025-01-12",
      downloads: 18,
      mpUsage: 1,
      image: "/images/nutrition-program.jpg",
      summary: "Comprehensive M&E framework for community-based nutrition programs targeting child malnutrition.",
    },
  ]

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "approved":
        return (
          <Badge className="bg-green-100 text-green-800 border border-green-200">
            <CheckCircle className="w-3 h-3 mr-1" />
            Approved
          </Badge>
        )
      case "pending":
        return (
          <Badge className="bg-yellow-100 text-yellow-800 border border-yellow-200">
            <Clock className="w-3 h-3 mr-1" />
            Pending Review
          </Badge>
        )
      case "revision_requested":
        return (
          <Badge className="bg-orange-100 text-orange-800 border border-orange-200">
            <XCircle className="w-3 h-3 mr-1" />
            Revision Requested
          </Badge>
        )
      default:
        return <Badge variant="secondary">{status}</Badge>
    }
  }

  const displayName = user ? `${user.firstName} ${user.lastName}`.trim() : "Collaborator"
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
                <h1 className="text-3xl font-bold mb-2">Welcome back, {displayTitle}! 🔬</h1>
                <p className="text-lg opacity-90 mb-2">
                  Continue contributing high-quality evidence-informed content to support informed decision-making.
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
                    <span className="font-semibold">Impact Score: {userStats.impactScore}%</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Users className="w-5 h-5" />
                    <span>{userStats.briefsUsedByMPs} MP Usages</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <FileText className="w-5 h-5" />
                    <span>{userStats.briefsApproved} Approved</span>
                  </div>
                </div>
              </div>
              <div className="hidden lg:block">
                <Image
                  src="/images/global-health-network.jpg"
                  alt="Global Health Network"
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
                  <p className="text-sm text-gray-600 mb-1">Briefs Submitted</p>
                  <p className="text-3xl font-bold text-primary">{userStats.briefsSubmitted}</p>
                  <p className="text-xs text-blue-600 flex items-center mt-1">
                    <TrendingUp className="w-3 h-3 mr-1" />
                    Active contributor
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
                  <p className="text-sm text-gray-600 mb-1">Briefs Approved</p>
                  <p className="text-3xl font-bold text-green-600">{userStats.briefsApproved}</p>
                  <p className="text-xs text-green-600 flex items-center mt-1">
                    <CheckCircle className="w-3 h-3 mr-1" />
                    67% approval rate
                  </p>
                </div>
                <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-green-600 rounded-xl flex items-center justify-center">
                  <CheckCircle className="w-6 h-6 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="card-hover border-0 shadow-lg">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Used by Action Makers</p>
                  <p className="text-3xl font-bold text-blue-600">{userStats.briefsUsedByMPs}</p>
                  <p className="text-xs text-blue-600 flex items-center mt-1">
                    <Users className="w-3 h-3 mr-1" />
                    High impact
                  </p>
                </div>
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center">
                  <Users className="w-6 h-6 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="card-hover border-0 shadow-lg">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Impact Score</p>
                  <p className="text-3xl font-bold text-purple-600">{userStats.impactScore}%</p>
                  <p className="text-xs text-purple-600 flex items-center mt-1">
                    <Award className="w-3 h-3 mr-1" />
                    Excellent rating
                  </p>
                </div>
                <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl flex items-center justify-center">
                  <Award className="w-6 h-6 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="my-briefs" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4 bg-gray-100 p-1 rounded-xl">
            <TabsTrigger value="my-briefs" className="rounded-lg">
              📄 My Briefs
            </TabsTrigger>
            <TabsTrigger value="upload" className="rounded-lg">
              📤 Upload New
            </TabsTrigger>
            <TabsTrigger value="approved-briefs" className="rounded-lg">
              ✅ Browse Approved
            </TabsTrigger>
            <TabsTrigger value="analytics" className="rounded-lg">
              📊 Analytics
            </TabsTrigger>
          </TabsList>

          <TabsContent value="my-briefs" className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-semibold text-gray-900">My Evidence-Informed Content</h2>
              <Link href="/upload-brief">
                <Button className="bg-secondary text-black hover:bg-secondary/90 shadow-lg">
                  <Upload className="w-4 h-4 mr-2" />
                  Upload New Brief
                </Button>
              </Link>
            </div>

            <div className="grid gap-6">
              {myBriefs.map((brief) => (
                <Card key={brief.id} className="card-hover border-0 shadow-lg overflow-hidden">
                  <div className="flex flex-col md:flex-row">
                    <div className="md:w-1/3 relative">
                      <Image
                        src={brief.image || "/placeholder.svg"}
                        alt={brief.title}
                        width={400}
                        height={250}
                        className="w-full h-48 md:h-full object-cover"
                      />
                      <div className="absolute top-4 left-4">{getStatusBadge(brief.status)}</div>
                    </div>
                    <CardContent className="md:w-2/3 p-6">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <h3 className="text-xl font-semibold mb-3 text-gray-900 leading-tight">{brief.title}</h3>
                          <p className="text-sm text-gray-600 mb-4 leading-relaxed">{brief.summary}</p>
                          <div className="flex items-center space-x-4 text-sm text-gray-600 mb-4">
                            <span>Theme: {brief.theme}</span>
                            <span>•</span>
                            <span>Submitted: {brief.submittedDate}</span>
                            {brief.reviewedDate && (
                              <>
                                <span>•</span>
                                <span>Reviewed: {brief.reviewedDate}</span>
                              </>
                            )}
                          </div>
                          <div className="flex items-center space-x-4 mb-3">
                            {brief.status === "approved" && (
                              <>
                                <span className="text-sm text-green-600 flex items-center">
                                  <FileText className="w-4 h-4 mr-1" />
                                  {brief.downloads} downloads
                                </span>
                                <span className="text-sm text-blue-600 flex items-center">
                                  <Users className="w-4 h-4 mr-1" />
                                  {brief.mpUsage} Action Maker usages
                                </span>
                              </>
                            )}
                          </div>
                        </div>
                        <div className="flex flex-col space-y-2 ml-4">
                          <Button
                            size="sm"
                            variant="outline"
                            className="border-primary text-primary hover:bg-primary hover:text-white bg-transparent"
                          >
                            <Eye className="w-4 h-4 mr-2" />
                            View
                          </Button>
                          {brief.status === "revision_requested" && (
                            <Button size="sm" className="bg-primary hover:bg-primary/90">
                              Edit
                            </Button>
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </div>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="upload" className="space-y-6">
            <Card className="border-0 shadow-lg">
              <CardHeader className="text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-secondary to-secondary/80 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Upload className="w-8 h-8 text-black" />
                </div>
                <CardTitle className="text-2xl">Upload New Evidence-Informed Content</CardTitle>
                <CardDescription className="text-lg">
                  Submit new evidence-informed content for review and publication
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center py-8">
                  <h3 className="text-xl font-semibold mb-4 text-gray-900">Ready to Share Your Research?</h3>
                  <p className="text-gray-600 mb-6 max-w-2xl mx-auto leading-relaxed">
                    Upload your evidence-informed content and contribute to informed health actions worldwide. Our
                    expert reviewers will ensure quality and relevance.
                  </p>
                  <div className="grid md:grid-cols-3 gap-4 mb-8 max-w-3xl mx-auto">
                    <div className="text-center p-4">
                      <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-3">
                        <FileText className="w-6 h-6 text-primary" />
                      </div>
                      <h4 className="font-semibold mb-2">Submit Content</h4>
                      <p className="text-sm text-gray-600">Upload your research and evidence-informed content</p>
                    </div>
                    <div className="text-center p-4">
                      <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-3">
                        <Users className="w-6 h-6 text-primary" />
                      </div>
                      <h4 className="font-semibold mb-2">Expert Review</h4>
                      <p className="text-sm text-gray-600">Get feedback from qualified reviewers</p>
                    </div>
                    <div className="text-center p-4">
                      <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-3">
                        <Award className="w-6 h-6 text-primary" />
                      </div>
                      <h4 className="font-semibold mb-2">Global Impact</h4>
                      <p className="text-sm text-gray-600">Influence health actions worldwide</p>
                    </div>
                  </div>
                  <Link href="/upload-brief">
                    <Button size="lg" className="bg-secondary text-black hover:bg-secondary/90 shadow-lg">
                      <Upload className="w-5 h-5 mr-2" />
                      Start Upload Process
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="approved-briefs" className="space-y-6">
            <Card className="border-0 shadow-lg">
              <CardHeader className="text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-primary to-primary/80 rounded-full flex items-center justify-center mx-auto mb-4">
                  <FileText className="w-8 h-8 text-white" />
                </div>
                <CardTitle className="text-2xl">Browse Approved Content</CardTitle>
                <CardDescription className="text-lg">
                  Explore evidence-informed content approved by reviewers and available to action makers
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center py-8">
                  <h3 className="text-xl font-semibold mb-4 text-gray-900">Explore Evidence-Informed Content</h3>
                  <p className="text-gray-600 mb-6 max-w-2xl mx-auto leading-relaxed">
                    Browse and learn from approved content in the platform. Discover best practices and innovative
                    approaches from fellow researchers.
                  </p>
                  <Link href="/browse-briefs">
                    <Button size="lg" className="bg-primary hover:bg-primary/90 shadow-lg">
                      <FileText className="w-5 h-5 mr-2" />
                      Browse Content Library
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="analytics" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card className="border-0 shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <TrendingUp className="w-5 h-5 mr-2 text-primary" />
                    Performance Overview
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span className="font-medium">Approval Rate</span>
                      <span className="text-green-600 font-semibold">67%</span>
                    </div>
                    <Progress value={67} className="h-3" />
                    <p className="text-xs text-gray-600 mt-1">8 out of 12 submissions approved</p>
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span className="font-medium">Action Maker Usage Rate</span>
                      <span className="text-blue-600 font-semibold">85%</span>
                    </div>
                    <Progress value={85} className="h-3" />
                    <p className="text-xs text-gray-600 mt-1">High engagement from action makers</p>
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span className="font-medium">Impact Score</span>
                      <span className="text-purple-600 font-semibold">85%</span>
                    </div>
                    <Progress value={85} className="h-3" />
                    <p className="text-xs text-gray-600 mt-1">Excellent overall performance</p>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Bell className="w-5 h-5 mr-2 text-primary" />
                    Recent Activity
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center space-x-3 p-3 bg-green-50 rounded-lg">
                      <CheckCircle className="w-5 h-5 text-green-500" />
                      <div>
                        <p className="text-sm font-medium">Content approved</p>
                        <p className="text-xs text-gray-600">Malaria Prevention content was approved</p>
                        <p className="text-xs text-gray-500">2 hours ago</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3 p-3 bg-blue-50 rounded-lg">
                      <Users className="w-5 h-5 text-blue-500" />
                      <div>
                        <p className="text-sm font-medium">Used by Action Maker</p>
                        <p className="text-xs text-gray-600">Dr. Sarah Johnson accessed your content</p>
                        <p className="text-xs text-gray-500">1 day ago</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3 p-3 bg-yellow-50 rounded-lg">
                      <Clock className="w-5 h-5 text-yellow-500" />
                      <div>
                        <p className="text-sm font-medium">Under review</p>
                        <p className="text-xs text-gray-600">Health Worker Training content</p>
                        <p className="text-xs text-gray-500">3 days ago</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  )
}
