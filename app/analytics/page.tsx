"use client"

import { useEffect, useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { DashboardLayout } from "@/components/dashboard-layout"
import { Badge } from "@/components/ui/badge"

export default function AnalyticsPage() {
  const [stats, setStats] = useState<any | null>(null)
  const [error, setError] = useState<string>("")
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const apiBase = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000"
        const token = typeof window !== "undefined" ? localStorage.getItem("token") : undefined
        if (!token) {
          setError("Not authenticated. Please log in again.")
          setLoading(false)
          return
        }
        const res = await fetch(`${apiBase}/api/dashboard/`, {
          headers: { Authorization: `Bearer ${token}` },
        })
        const data = await res.json()
        if (!res.ok) {
          setError(data.error || "Failed to load analytics")
        } else {
          setStats(data)
        }
      } catch (e: any) {
        setError("Network error loading analytics")
      } finally {
        setLoading(false)
      }
    }
    fetchStats()
  }, [])

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold">My Analytics</h1>
          <Badge variant="secondary">Live</Badge>
        </div>

        {loading ? (
          <div className="text-gray-600">Loading analytics...</div>
        ) : error ? (
          <div className="text-red-600">{error}</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {stats?.content_accessed !== undefined && (
              <Card>
                <CardHeader>
                  <CardTitle>Content Accessed</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold">{stats.content_accessed}</div>
                </CardContent>
              </Card>
            )}
            {stats?.speeches_generated !== undefined && (
              <Card>
                <CardHeader>
                  <CardTitle>Speeches Generated</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold">{stats.speeches_generated}</div>
                </CardContent>
              </Card>
            )}
            {stats?.total_tokens !== undefined && (
              <Card>
                <CardHeader>
                  <CardTitle>Total Tokens</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold">{stats.total_tokens}</div>
                </CardContent>
              </Card>
            )}
            {stats?.contributions !== undefined && (
              <Card>
                <CardHeader>
                  <CardTitle>Contributions</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold">{stats.contributions}</div>
                </CardContent>
              </Card>
            )}

            {stats?.briefs_submitted !== undefined && (
              <Card>
                <CardHeader>
                  <CardTitle>Briefs Submitted</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold">{stats.briefs_submitted}</div>
                </CardContent>
              </Card>
            )}
            {stats?.briefs_approved !== undefined && (
              <Card>
                <CardHeader>
                  <CardTitle>Briefs Approved</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold">{stats.briefs_approved}</div>
                </CardContent>
              </Card>
            )}
            {stats?.total_downloads !== undefined && (
              <Card>
                <CardHeader>
                  <CardTitle>Total Downloads</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold">{stats.total_downloads}</div>
                </CardContent>
              </Card>
            )}
            {stats?.mp_usage !== undefined && (
              <Card>
                <CardHeader>
                  <CardTitle>MP Usage</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold">{stats.mp_usage}</div>
                </CardContent>
              </Card>
            )}

            {stats?.briefs_reviewed !== undefined && (
              <Card>
                <CardHeader>
                  <CardTitle>Briefs Reviewed</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold">{stats.briefs_reviewed}</div>
                </CardContent>
              </Card>
            )}
            {stats?.pending_reviews !== undefined && (
              <Card>
                <CardHeader>
                  <CardTitle>Pending Reviews</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold">{stats.pending_reviews}</div>
                </CardContent>
              </Card>
            )}
            {stats?.approval_rate !== undefined && (
              <Card>
                <CardHeader>
                  <CardTitle>Approval Rate</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold">{stats.approval_rate}%</div>
                </CardContent>
              </Card>
            )}
            {stats?.avg_review_days !== undefined && (
              <Card>
                <CardHeader>
                  <CardTitle>Avg Review Days</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold">{stats.avg_review_days}</div>
                </CardContent>
              </Card>
            )}
          </div>
        )}
      </div>
    </DashboardLayout>
  )
}


