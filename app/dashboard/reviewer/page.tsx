"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Textarea } from "@/components/ui/textarea"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { FileText, Eye, CheckCircle, XCircle, Clock, TrendingUp, Award, AlertCircle } from "lucide-react"
import { DashboardLayout } from "@/components/dashboard-layout"

interface User {
  id: number
  email: string
  firstName: string
  lastName: string
  role: string
  organization: string
}

export default function ReviewerDashboard() {
  const [selectedBrief, setSelectedBrief] = useState<number | null>(null)
  const [reviewComment, setReviewComment] = useState("")
  const [user, setUser] = useState<User | null>(null)

  useEffect(() => {
    // Get user data from localStorage
    const userData = localStorage.getItem("user")
    if (userData) {
      setUser(JSON.parse(userData))
    }
  }, [])

  const userStats = {
    briefsReviewed: 45,
    averageReviewTime: "2.3 days",
    approvalRate: 78,
    pendingReviews: 6,
  }

  const assignedBriefs = [
    {
      id: 1,
      title: "Community Health Worker Training Framework",
      theme: "Health Systems",
      author: "Dr. Sarah Johnson",
      submittedDate: "2025-01-20",
      daysWaiting: 2,
      priority: "high",
    },
    {
      id: 2,
      title: "Digital Health Records Implementation Guide",
      theme: "Health Technology",
      author: "Prof. Michael Chen",
      submittedDate: "2025-01-18",
      daysWaiting: 4,
      priority: "medium",
    },
    {
      id: 3,
      title: "Maternal Health Service Delivery Model",
      theme: "Maternal Health",
      author: "Dr. Amina Hassan",
      submittedDate: "2025-01-15",
      daysWaiting: 7,
      priority: "high",
    },
  ]

  const recentReviews = [
    {
      id: 1,
      title: "Strengthening Malaria Prevention in Rural Communities",
      author: "Dr. Sarah Johnson",
      reviewDate: "2025-01-18",
      decision: "approved",
      theme: "Malaria",
    },
    {
      id: 2,
      title: "HIV Testing Scale-up Strategy",
      author: "Prof. Michael Chen",
      reviewDate: "2025-01-16",
      decision: "revision_requested",
      theme: "HIV/AIDS",
    },
  ]

  const handleReviewAction = (briefId: number, action: string) => {
    console.log(`${action} brief ${briefId}`)
    // Handle review action
  }

  const getPriorityBadge = (priority: string) => {
    switch (priority) {
      case "high":
        return <Badge className="bg-red-100 text-red-800">High Priority</Badge>
      case "medium":
        return <Badge className="bg-yellow-100 text-yellow-800">Medium Priority</Badge>
      case "low":
        return <Badge className="bg-green-100 text-green-800">Low Priority</Badge>
      default:
        return <Badge variant="secondary">{priority}</Badge>
    }
  }

  const getDecisionBadge = (decision: string) => {
    switch (decision) {
      case "approved":
        return (
          <Badge className="bg-green-100 text-green-800">
            <CheckCircle className="w-3 h-3 mr-1" />
            Approved
          </Badge>
        )
      case "revision_requested":
        return (
          <Badge className="bg-orange-100 text-orange-800">
            <AlertCircle className="w-3 h-3 mr-1" />
            Revision Requested
          </Badge>
        )
      case "rejected":
        return (
          <Badge className="bg-red-100 text-red-800">
            <XCircle className="w-3 h-3 mr-1" />
            Rejected
          </Badge>
        )
      default:
        return <Badge variant="secondary">{decision}</Badge>
    }
  }

  const displayName = user ? `${user.firstName} ${user.lastName}` : "Reviewer"
  const displayTitle = user?.firstName ? `Prof. ${user.firstName} ${user.lastName}` : "Prof. Reviewer"

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Welcome Section */}
        <div className="bg-gradient-to-r from-primary to-primary/80 text-white rounded-lg p-6">
          <h1 className="text-2xl font-bold mb-2">Welcome back, {displayTitle}</h1>
          <p className="opacity-90">
            Review and validate evidence-based content to ensure high-quality, evidence-based content for action makers.
          </p>
          {user?.organization && <p className="text-sm opacity-75 mt-1">{user.organization}</p>}
          <div className="flex items-center mt-4 space-x-4">
            <div className="flex items-center space-x-2">
              <Clock className="w-5 h-5" />
              <span className="font-semibold">{userStats.pendingReviews} Pending Reviews</span>
            </div>
            <div className="flex items-center space-x-2">
              <Award className="w-5 h-5" />
              <span>{userStats.approvalRate}% Approval Rate</span>
            </div>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Content Reviewed</p>
                  <p className="text-2xl font-bold text-primary">{userStats.briefsReviewed}</p>
                </div>
                <FileText className="w-8 h-8 text-secondary" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Pending Reviews</p>
                  <p className="text-2xl font-bold text-orange-600">{userStats.pendingReviews}</p>
                </div>
                <Clock className="w-8 h-8 text-orange-500" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Approval Rate</p>
                  <p className="text-2xl font-bold text-green-600">{userStats.approvalRate}%</p>
                </div>
                <CheckCircle className="w-8 h-8 text-green-500" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Avg Review Time</p>
                  <p className="text-2xl font-bold text-blue-600">{userStats.averageReviewTime}</p>
                </div>
                <TrendingUp className="w-8 h-8 text-blue-500" />
              </div>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="pending" className="space-y-4">
          <TabsList>
            <TabsTrigger value="pending">Pending Reviews ({userStats.pendingReviews})</TabsTrigger>
            <TabsTrigger value="completed">Completed Reviews</TabsTrigger>
            <TabsTrigger value="analytics">Review Analytics</TabsTrigger>
          </TabsList>

          <TabsContent value="pending" className="space-y-4">
            <div className="space-y-4">
              {assignedBriefs.map((brief) => (
                <Card key={brief.id} className="hover:shadow-md transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <h3 className="text-lg font-semibold mb-2">{brief.title}</h3>
                        <div className="flex items-center space-x-4 text-sm text-gray-600 mb-3">
                          <span>By {brief.author}</span>
                          <span>•</span>
                          <span>Theme: {brief.theme}</span>
                          <span>•</span>
                          <span>Submitted: {brief.submittedDate}</span>
                          <span>•</span>
                          <span className="text-orange-600">{brief.daysWaiting} days waiting</span>
                        </div>
                        <div className="flex items-center space-x-2 mb-3">{getPriorityBadge(brief.priority)}</div>
                      </div>
                      <div className="flex space-x-2">
                        <Button size="sm" variant="outline">
                          <Eye className="w-4 h-4 mr-2" />
                          Review
                        </Button>
                      </div>
                    </div>

                    {selectedBrief === brief.id && (
                      <div className="mt-4 pt-4 border-t">
                        <div className="space-y-4">
                          <div>
                            <label className="text-sm font-medium mb-2 block">Review Comments</label>
                            <Textarea
                              placeholder="Add your review comments and suggestions..."
                              value={reviewComment}
                              onChange={(e) => setReviewComment(e.target.value)}
                              rows={3}
                            />
                          </div>
                          <div className="flex space-x-2">
                            <Button
                              size="sm"
                              className="bg-green-600 hover:bg-green-700"
                              onClick={() => handleReviewAction(brief.id, "approve")}
                            >
                              <CheckCircle className="w-4 h-4 mr-2" />
                              Approve
                            </Button>
                            <Button
                              size="sm"
                              className="bg-orange-600 hover:bg-orange-700"
                              onClick={() => handleReviewAction(brief.id, "request_revision")}
                            >
                              <AlertCircle className="w-4 h-4 mr-2" />
                              Request Revision
                            </Button>
                            <Button
                              size="sm"
                              variant="destructive"
                              onClick={() => handleReviewAction(brief.id, "reject")}
                            >
                              <XCircle className="w-4 h-4 mr-2" />
                              Reject
                            </Button>
                          </div>
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="completed" className="space-y-4">
            <div className="space-y-4">
              {recentReviews.map((review) => (
                <Card key={review.id} className="hover:shadow-md transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <h3 className="text-lg font-semibold mb-2">{review.title}</h3>
                        <div className="flex items-center space-x-4 text-sm text-gray-600 mb-3">
                          <span>By {review.author}</span>
                          <span>•</span>
                          <span>Theme: {review.theme}</span>
                          <span>•</span>
                          <span>Reviewed: {review.reviewDate}</span>
                        </div>
                        <div className="flex items-center space-x-2">{getDecisionBadge(review.decision)}</div>
                      </div>
                      <div className="flex space-x-2">
                        <Button size="sm" variant="outline">
                          <Eye className="w-4 h-4 mr-2" />
                          View Details
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="analytics" className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Review Performance</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Total Reviews</span>
                      <span className="font-semibold">{userStats.briefsReviewed}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Approval Rate</span>
                      <span className="font-semibold text-green-600">{userStats.approvalRate}%</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Average Review Time</span>
                      <span className="font-semibold">{userStats.averageReviewTime}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Pending Reviews</span>
                      <span className="font-semibold text-orange-600">{userStats.pendingReviews}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Review Distribution by Theme</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Malaria</span>
                      <span className="font-semibold">12</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">HIV/AIDS</span>
                      <span className="font-semibold">8</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Maternal Health</span>
                      <span className="font-semibold">10</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Health Systems</span>
                      <span className="font-semibold">15</span>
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
