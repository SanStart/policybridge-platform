import { DashboardLayout } from "@/components/dashboard-layout"

export default function ImplementerDashboardLoading() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Welcome Section Skeleton */}
        <div className="bg-gray-200 animate-pulse rounded-lg h-32"></div>

        {/* Stats Skeleton */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="bg-gray-200 animate-pulse rounded-lg h-24"></div>
          ))}
        </div>

        {/* Quick Actions Skeleton */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="bg-gray-200 animate-pulse rounded-lg h-24"></div>
          ))}
        </div>

        {/* Content Skeleton */}
        <div className="space-y-4">
          <div className="bg-gray-200 animate-pulse rounded h-8 w-48"></div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="bg-gray-200 animate-pulse rounded-lg h-64"></div>
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}
