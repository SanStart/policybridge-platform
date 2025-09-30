"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Badge } from "@/components/ui/badge"
import {
  Bell,
  Settings,
  LogOut,
  User,
  FileText,
  Users,
  Shield,
  Heart,
  Home,
  BarChart3,
  MessageSquare,
  Award,
  Globe,
} from "lucide-react"
import { Logo } from "@/components/logo"
import Link from "next/link"
import { useRouter, usePathname } from "next/navigation"
import { useToast } from "@/hooks/use-toast"

interface DashboardLayoutProps {
  children: React.ReactNode
}

export function DashboardLayout({ children }: DashboardLayoutProps) {
  const [user, setUser] = useState<any | null>(null)
  const router = useRouter()
  const pathname = usePathname()
  const { toast } = useToast()

  useEffect(() => {
    const userData = localStorage.getItem("user")
    if (userData) {
      try {
        const parsedUser = JSON.parse(userData)
        console.log("User data loaded:", parsedUser) // Debug log
        setUser(parsedUser)
      } catch (error) {
        console.error("Error parsing user data:", error)
        localStorage.removeItem("user") // Clear invalid data
        router.push("/auth/login")
      }
    } else {
      // Only redirect if we're not already on the login page
      if (!pathname.includes("/auth/login")) {
        console.log("No user data, redirecting to login") // Debug log
        router.push("/auth/login")
      }
    }
  }, [router, pathname])

  const handleLogout = () => {
    localStorage.removeItem("user")
    toast({
      title: "Logged out successfully",
      description: "You have been logged out of your account.",
    })
    router.push("/auth/login")
  }

  const getRoleIcon = (role: string) => {
    switch (role) {
      case "policymaker":
        return <Heart className="w-4 h-4" />
      case "implementer":
        return <Users className="w-4 h-4" />
      case "reviewer":
        return <Shield className="w-4 h-4" />
      case "admin":
        return <FileText className="w-4 h-4" />
      default:
        return <User className="w-4 h-4" />
    }
  }

  const getRoleColor = (role: string) => {
    switch (role) {
      case "policymaker":
        return "bg-orange-100 text-orange-800"
      case "implementer":
        return "bg-blue-100 text-blue-800"
      case "reviewer":
        return "bg-purple-100 text-purple-800"
      case "admin":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getRoleDisplayName = (role: string) => {
    switch (role) {
      case "policymaker":
        return "Policy Maker"
      case "implementer":
        return "Implementer"
      case "reviewer":
        return "Reviewer"
      case "admin":
        return "Admin"
      default:
        return role
    }
  }

  const getNavigationItems = (role: string) => {
    const baseItems = [{ href: `/dashboard/${role}`, icon: Home, label: "Dashboard" }]

    switch (role) {
      case "policymaker":
        return [
          ...baseItems,
          { href: "/policy-briefs", icon: FileText, label: "Policy Briefs" },
          { href: "/speech-generator", icon: MessageSquare, label: "Speech Generator" },
          { href: "/policy-analytics", icon: BarChart3, label: "Policy Analytics" },
        ]
      case "implementer":
        return [
          ...baseItems,
          { href: "/speech-generator", icon: MessageSquare, label: "AI Speech Generator" },
          { href: "/browse-content", icon: FileText, label: "Browse Content" },
          { href: "/upload-brief", icon: FileText, label: "Upload Brief" },
          { href: "/analytics", icon: BarChart3, label: "Analytics" },
        ]
      case "reviewer":
        return [
          ...baseItems,
          { href: "/review-queue", icon: Shield, label: "Review Queue" },
          { href: "/reviewed-content", icon: FileText, label: "Reviewed Content" },
          { href: "/reviewer-analytics", icon: BarChart3, label: "Analytics" },
        ]
      case "admin":
        return [
          ...baseItems,
          { href: "/user-management", icon: Users, label: "User Management" },
          { href: "/content-management", icon: FileText, label: "Content Management" },
          { href: "/platform-analytics", icon: BarChart3, label: "Platform Analytics" },
          { href: "/system-settings", icon: Settings, label: "System Settings" },
        ]
      default:
        return baseItems
    }
  }

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary"></div>
      </div>
    )
  }

  const displayName = `${user.firstName} ${user.lastName}`.trim()
  const displayTitle = user.title ? `${user.title} ${displayName}` : displayName
  const navigationItems = getNavigationItems(user.role)

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="px-6 py-4">
          <div className="flex items-center justify-between">
            {/* Logo and Navigation */}
            <div className="flex items-center space-x-8">
              <Link href="/" className="flex items-center space-x-3">
                <Logo size="md" />
                <div>
                  <h1 className="text-lg font-bold text-primary">Bridgh</h1>
                  <p className="text-xs text-gray-600">Bridge Global Health Evidence</p>
                </div>
              </Link>

              {/* Navigation */}
              <nav className="hidden md:flex items-center space-x-6">
                {navigationItems.map((item) => {
                  const isActive = pathname === item.href
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={`flex items-center space-x-2 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                        isActive ? "bg-primary/10 text-primary" : "text-gray-600 hover:text-primary hover:bg-gray-100"
                      }`}
                    >
                      <item.icon className="w-4 h-4" />
                      <span>{item.label}</span>
                    </Link>
                  )
                })}
              </nav>
            </div>

            {/* User Menu */}
            <div className="flex items-center space-x-4">
              {/* Notifications */}
              <Button variant="ghost" size="sm" className="relative">
                <Bell className="w-5 h-5" />
                <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full text-xs"></span>
              </Button>

              {/* User Dropdown */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="flex items-center space-x-3 p-2 hover:bg-gray-100 rounded-lg">
                    <Avatar className="w-8 h-8">
                      <AvatarImage src={user.profilePhotoUrl || "/placeholder.svg"} alt={displayName} />
                      <AvatarFallback className="bg-primary text-white text-sm">
                        {user.firstName?.[0]}
                        {user.lastName?.[0]}
                      </AvatarFallback>
                    </Avatar>
                    <div className="hidden md:block text-left">
                      <p className="text-sm font-medium text-gray-900">{displayTitle}</p>
                      <div className="flex items-center space-x-2">
                        <Badge className={`${getRoleColor(user.role)} text-xs px-2 py-0.5`}>
                          {getRoleIcon(user.role)}
                          <span className="ml-1">{getRoleDisplayName(user.role)}</span>
                        </Badge>
                      </div>
                    </div>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-64">
                  <DropdownMenuLabel>
                    <div className="flex flex-col space-y-2">
                      <p className="font-medium">{displayTitle}</p>
                      <p className="text-xs text-gray-600">{user.email}</p>
                      {user.organization && (
                        <p className="text-xs text-gray-500 flex items-center">
                          <Globe className="w-3 h-3 mr-1" />
                          {user.organization}
                        </p>
                      )}
                      <Badge className={`${getRoleColor(user.role)} text-xs w-fit`}>
                        {getRoleIcon(user.role)}
                        <span className="ml-1">{getRoleDisplayName(user.role)}</span>
                      </Badge>
                    </div>
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem>
                    <User className="w-4 h-4 mr-2" />
                    Profile Settings
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <Award className="w-4 h-4 mr-2" />
                    My Achievements
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <Settings className="w-4 h-4 mr-2" />
                    Account Settings
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={handleLogout} className="text-red-600">
                    <LogOut className="w-4 h-4 mr-2" />
                    Sign Out
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="px-6 py-8">
        <div className="max-w-7xl mx-auto">{children}</div>
      </main>
    </div>
  )
}
