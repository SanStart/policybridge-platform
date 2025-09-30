"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { DashboardLayout } from "@/components/dashboard-layout"

export default function DashboardPage() {
  const router = useRouter()

  useEffect(() => {
    // Get user data and redirect to appropriate dashboard
    const userData = localStorage.getItem("user")
    if (userData) {
      try {
        const user = JSON.parse(userData)
        const dashboardRoutes = {
          policymaker: "/dashboard/policymaker",
          implementer: "/dashboard/implementer",
          reviewer: "/dashboard/reviewer",
          admin: "/dashboard/admin",
        }

        const redirectPath = dashboardRoutes[user.role as keyof typeof dashboardRoutes]
        if (redirectPath) {
          router.replace(redirectPath)
        }
      } catch (error) {
        console.error("Error parsing user data:", error)
        router.push("/auth/login")
      }
    } else {
      router.push("/auth/login")
    }
  }, [router])

  return (
    <DashboardLayout>
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-gray-600">Redirecting to your dashboard...</p>
        </div>
      </div>
    </DashboardLayout>
  )
}
