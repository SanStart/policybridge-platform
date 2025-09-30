"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import {
  Users,
  FileText,
  Award,
  TrendingUp,
  UserPlus,
  Settings,
  BarChart3,
  Shield,
  Bell,
  Eye,
  Edit,
  Trash2,
} from "lucide-react"
import { DashboardLayout } from "@/components/dashboard-layout"

export default function AdminDashboard() {
  const [selectedUserRole, setSelectedUserRole] = useState("all")

  const platformStats = {
    totalUsers: 156,
    totalBriefs: 89,
    activeReviews: 12,
    totalTokensAwarded: 15420,
  }

  const users = [
    {
      id: 1,
      name: "Hon. John Mwalimu",
      email: "j.mwalimu@parliament.go.tz",
      role: "policymaker",
      status: "active",
      joinDate: "2024-12-15",
      lastActive: "2025-01-22",
    },
    {
      id: 2,
      name: "Dr. Sarah Johnson",
      email: "s.johnson@research.org",
      role: "collaborator",
      status: "active",
      joinDate: "2024-11-20",
      lastActive: "2025-01-21",
    },
    {
      id: 3,
      name: "Prof. David Mwangi",
      email: "d.mwangi@university.ac.tz",
      role: "reviewer",
      status: "active",
      joinDate: "2024-10-10",
      lastActive: "2025-01-20",
    },
  ]

  const recentBriefs = [
    {
      id: 1,
      title: "Community Health Worker Training Framework",
      author: "Dr. Sarah Johnson",
      theme: "Health Systems",
      status: "pending_review",
      submittedDate: "2025-01-20",
      assignedReviewer: "Prof. David Mwangi",
    },
    {
      id: 2,
      title: "Malaria Prevention in Rural Communities",
      author: "Dr. Amina Hassan",
      theme: "Malaria",
      status: "approved",
      submittedDate: "2025-01-15",
      assignedReviewer: "Prof. Michael Chen",
    },
  ]

  const getRoleBadge = (role: string) => {
    switch (role) {
      case "policymaker":
        return <Badge className="bg-blue-100 text-blue-800">Policy Maker</Badge>
      case "collaborator":
        return <Badge className="bg-green-100 text-green-800">Collaborator</Badge>
      case "reviewer":
        return <Badge className="bg-purple-100 text-purple-800">Reviewer</Badge>
      case "admin":
        return <Badge className="bg-red-100 text-red-800">Admin</Badge>
      default:
        return <Badge variant="secondary">{role}</Badge>
    }
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "active":
        return <Badge className="bg-green-100 text-green-800">Active</Badge>
      case "inactive":
        return <Badge className="bg-gray-100 text-gray-800">Inactive</Badge>
      case "suspended":
        return <Badge className="bg-red-100 text-red-800">Suspended</Badge>
      default:
        return <Badge variant="secondary">{status}</Badge>
    }
  }

  const getBriefStatusBadge = (status: string) => {
    switch (status) {
      case "approved":
        return <Badge className="bg-green-100 text-green-800">Approved</Badge>
      case "pending_review":
        return <Badge className="bg-yellow-100 text-yellow-800">Pending Review</Badge>
      case "revision_requested":
        return <Badge className="bg-orange-100 text-orange-800">Revision Requested</Badge>
      case "rejected":
        return <Badge className="bg-red-100 text-red-800">Rejected</Badge>
      default:
        return <Badge variant="secondary">{status}</Badge>
    }
  }

  return (
    <DashboardLayout userRole="Admin" userName="Admin User">
      <div className="space-y-6">
        {/* Welcome Section */}
        <div className="bg-gradient-to-r from-primary to-primary/80 text-white rounded-lg p-6">
          <h1 className="text-2xl font-bold mb-2">Admin Dashboard</h1>
          <p className="opacity-90">Manage users, oversee policy briefs, and monitor platform performance.</p>
          <div className="flex items-center mt-4 space-x-4">
            <div className="flex items-center space-x-2">
              <Users className="w-5 h-5" />
              <span className="font-semibold">{platformStats.totalUsers} Total Users</span>
            </div>
            <div className="flex items-center space-x-2">
              <FileText className="w-5 h-5" />
              <span>{platformStats.totalBriefs} Policy Briefs</span>
            </div>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Total Users</p>
                  <p className="text-2xl font-bold text-primary">{platformStats.totalUsers}</p>
                </div>
                <Users className="w-8 h-8 text-secondary" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Policy Briefs</p>
                  <p className="text-2xl font-bold text-primary">{platformStats.totalBriefs}</p>
                </div>
                <FileText className="w-8 h-8 text-secondary" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Active Reviews</p>
                  <p className="text-2xl font-bold text-orange-600">{platformStats.activeReviews}</p>
                </div>
                <Shield className="w-8 h-8 text-orange-500" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Tokens Awarded</p>
                  <p className="text-2xl font-bold text-purple-600">{platformStats.totalTokensAwarded}</p>
                </div>
                <Award className="w-8 h-8 text-purple-500" />
              </div>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="users" className="space-y-4">
          <TabsList>
            <TabsTrigger value="users">User Management</TabsTrigger>
            <TabsTrigger value="briefs">Brief Management</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
            <TabsTrigger value="settings">Platform Settings</TabsTrigger>
          </TabsList>

          <TabsContent value="users" className="space-y-4">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-semibold">User Management</h2>
              <Button className="bg-secondary text-black hover:bg-secondary/90">
                <UserPlus className="w-4 h-4 mr-2" />
                Add New User
              </Button>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Input placeholder="Search users..." className="flex-1" />
              <Select value={selectedUserRole} onValueChange={setSelectedUserRole}>
                <SelectTrigger className="w-full sm:w-48">
                  <SelectValue placeholder="Filter by role" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Roles</SelectItem>
                  <SelectItem value="policymaker">Policy Makers</SelectItem>
                  <SelectItem value="collaborator">Collaborators</SelectItem>
                  <SelectItem value="reviewer">Reviewers</SelectItem>
                  <SelectItem value="admin">Admins</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <Card>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Name</TableHead>
                    <TableHead>Email</TableHead>
                    <TableHead>Role</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Join Date</TableHead>
                    <TableHead>Last Active</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {users.map((user) => (
                    <TableRow key={user.id}>
                      <TableCell className="font-medium">{user.name}</TableCell>
                      <TableCell>{user.email}</TableCell>
                      <TableCell>{getRoleBadge(user.role)}</TableCell>
                      <TableCell>{getStatusBadge(user.status)}</TableCell>
                      <TableCell>{user.joinDate}</TableCell>
                      <TableCell>{user.lastActive}</TableCell>
                      <TableCell>
                        <div className="flex space-x-2">
                          <Button size="sm" variant="outline">
                            <Eye className="w-4 h-4" />
                          </Button>
                          <Button size="sm" variant="outline">
                            <Edit className="w-4 h-4" />
                          </Button>
                          <Button size="sm" variant="outline">
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </Card>
          </TabsContent>

          <TabsContent value="briefs" className="space-y-4">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-semibold">Policy Brief Management</h2>
              <div className="flex space-x-2">
                <Button variant="outline">
                  <Settings className="w-4 h-4 mr-2" />
                  Assign Reviewers
                </Button>
                <Button className="bg-primary hover:bg-primary/90">
                  <Bell className="w-4 h-4 mr-2" />
                  Send Notifications
                </Button>
              </div>
            </div>

            <Card>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Title</TableHead>
                    <TableHead>Author</TableHead>
                    <TableHead>Theme</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Submitted</TableHead>
                    <TableHead>Assigned Reviewer</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {recentBriefs.map((brief) => (
                    <TableRow key={brief.id}>
                      <TableCell className="font-medium">{brief.title}</TableCell>
                      <TableCell>{brief.author}</TableCell>
                      <TableCell>{brief.theme}</TableCell>
                      <TableCell>{getBriefStatusBadge(brief.status)}</TableCell>
                      <TableCell>{brief.submittedDate}</TableCell>
                      <TableCell>{brief.assignedReviewer}</TableCell>
                      <TableCell>
                        <div className="flex space-x-2">
                          <Button size="sm" variant="outline">
                            <Eye className="w-4 h-4" />
                          </Button>
                          <Button size="sm" variant="outline">
                            <Settings className="w-4 h-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </Card>
          </TabsContent>

          <TabsContent value="analytics" className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>User Distribution</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Policy Makers</span>
                      <span className="font-semibold">45</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Collaborators</span>
                      <span className="font-semibold">67</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Reviewers</span>
                      <span className="font-semibold">32</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Admins</span>
                      <span className="font-semibold">12</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Brief Status Overview</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Approved</span>
                      <span className="font-semibold text-green-600">56</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Pending Review</span>
                      <span className="font-semibold text-yellow-600">12</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Revision Requested</span>
                      <span className="font-semibold text-orange-600">8</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Rejected</span>
                      <span className="font-semibold text-red-600">13</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Platform Activity</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Daily Active Users</span>
                      <span className="font-semibold">89</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Briefs Downloaded</span>
                      <span className="font-semibold">234</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Speeches Generated</span>
                      <span className="font-semibold">45</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Reviews Completed</span>
                      <span className="font-semibold">67</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="settings" className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Platform Configuration</CardTitle>
                  <CardDescription>Manage platform-wide settings and configurations</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <Button className="w-full" variant="outline">
                    <Settings className="w-4 h-4 mr-2" />
                    General Settings
                  </Button>
                  <Button className="w-full" variant="outline">
                    <Bell className="w-4 h-4 mr-2" />
                    Notification Settings
                  </Button>
                  <Button className="w-full" variant="outline">
                    <Award className="w-4 h-4 mr-2" />
                    Token Management
                  </Button>
                  <Button className="w-full" variant="outline">
                    <Shield className="w-4 h-4 mr-2" />
                    Security Settings
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>System Reports</CardTitle>
                  <CardDescription>Generate and download system reports</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <Button className="w-full" variant="outline">
                    <BarChart3 className="w-4 h-4 mr-2" />
                    User Activity Report
                  </Button>
                  <Button className="w-full" variant="outline">
                    <FileText className="w-4 h-4 mr-2" />
                    Brief Analytics Report
                  </Button>
                  <Button className="w-full" variant="outline">
                    <TrendingUp className="w-4 h-4 mr-2" />
                    Platform Performance Report
                  </Button>
                  <Button className="w-full" variant="outline">
                    <Users className="w-4 h-4 mr-2" />
                    User Engagement Report
                  </Button>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  )
}
