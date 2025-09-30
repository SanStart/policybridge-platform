"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Eye, EyeOff, ArrowRight, Users, FileText, Shield, Heart } from "lucide-react"
import { Logo } from "@/components/logo"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useToast } from "@/hooks/use-toast"
import Image from "next/image"

export default function LoginPage() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [role, setRole] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()
  const { toast } = useToast()


  const dashboardRoutes = {
    policymaker: "/dashboard/policymaker",
    implementer: "/dashboard/implementer",
    reviewer: "/dashboard/reviewer",
    admin: "/dashboard/admin",
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    try {
      // Make API call to Django backend
      const apiBase = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000"
      const response = await fetch(`${apiBase}/api/auth/login/`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password, role }),
      })

      const data = await response.json()

      if (response.ok) {
        // Store tokens for authenticated API calls
        if (data.access) {
          localStorage.setItem("token", data.access)
        }
        if (data.refresh) {
          localStorage.setItem("refreshToken", data.refresh)
        }
        // Store user data
        localStorage.setItem("user", JSON.stringify(data.user))

        toast({
          title: "Login successful!",
          description: `Welcome back, ${data.user.firstName} ${data.user.lastName}`,
        })

        // Small delay to ensure localStorage is written
        setTimeout(() => {
          const redirectPath = dashboardRoutes[data.user.role as keyof typeof dashboardRoutes] || "/dashboard"
          console.log("Redirecting to:", redirectPath) // Debug log
          router.push(redirectPath)
        }, 100)
      } else {
        toast({
          title: "Login failed",
          description: data.message || "Invalid credentials",
          variant: "destructive",
        })
      }
    } catch (error) {
      console.error("Login error:", error)
      toast({
        title: "Error",
        description: "Something went wrong. Please try again.",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }


  return (
    <div className="min-h-screen flex">
      {/* Left side - Login Form */}
      <div className="flex-1 flex items-center justify-center p-8 bg-white">
        <div className="w-full max-w-md space-y-8">
          {/* Logo and Header */}
          <div className="text-center">
            <div className="flex items-center justify-center space-x-3 mb-6">
              <Logo size="lg" />
              <div>
                <h1 className="text-2xl font-bold text-primary">Bridgh</h1>
                <p className="text-sm text-gray-600">Bridge Global Health Evidence</p>
              </div>
            </div>
            <h2 className="text-3xl font-bold text-gray-900 mb-2">Welcome back</h2>
            <p className="text-gray-600">Sign in to your account to continue</p>
          </div>


          {/* Login Form */}
          <Card className="border-0 shadow-lg">
            <CardHeader className="space-y-1 pb-4">
              <CardTitle className="text-xl">Sign In</CardTitle>
              <CardDescription>Enter your credentials to access your account</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="h-11 focus:ring-primary focus:border-primary"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="password">Password</Label>
                  <div className="relative">
                    <Input
                      id="password"
                      type={showPassword ? "text" : "password"}
                      placeholder="Enter your password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                      className="h-11 pr-10 focus:ring-primary focus:border-primary"
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? (
                        <EyeOff className="h-4 w-4 text-gray-400" />
                      ) : (
                        <Eye className="h-4 w-4 text-gray-400" />
                      )}
                    </Button>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="role">Role</Label>
                  <Select value={role} onValueChange={setRole} required>
                    <SelectTrigger className="h-11 focus:ring-primary focus:border-primary">
                      <SelectValue placeholder="Select your role" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="policymaker">
                        <div className="flex items-center space-x-2">
                          <Heart className="w-4 h-4" />
                          <span>Policy Maker</span>
                        </div>
                      </SelectItem>
                      <SelectItem value="implementer">
                        <div className="flex items-center space-x-2">
                          <Users className="w-4 h-4" />
                          <span>Implementer</span>
                        </div>
                      </SelectItem>
                      <SelectItem value="reviewer">
                        <div className="flex items-center space-x-2">
                          <Shield className="w-4 h-4" />
                          <span>Reviewer</span>
                        </div>
                      </SelectItem>
                      <SelectItem value="admin">
                        <div className="flex items-center space-x-2">
                          <FileText className="w-4 h-4" />
                          <span>Admin</span>
                        </div>
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <Button
                  type="submit"
                  className="w-full h-11 bg-primary hover:bg-primary/90 text-white font-medium"
                  disabled={isLoading}
                >
                  {isLoading ? (
                    "Signing in..."
                  ) : (
                    <>
                      Sign In
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </>
                  )}
                </Button>
              </form>

              <div className="mt-6 text-center">
                <p className="text-sm text-gray-600">
                  Don't have an account?{" "}
                  <Link href="/auth/register" className="font-medium text-primary hover:text-primary/80">
                    Sign up
                  </Link>
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Right side - Hero Image and Info */}
      <div className="hidden lg:flex lg:flex-1 relative">
        <div className="absolute inset-0 gradient-bg"></div>
        <div className="absolute inset-0 bg-black/30"></div>
        <div className="relative flex flex-col justify-center p-12 text-white">
          <div className="max-w-lg">
            <h2 className="text-4xl font-bold mb-6">Transform Global Health with Evidence-Informed Actions</h2>
            <p className="text-xl mb-8 opacity-90 leading-relaxed">
              Join thousands of health professionals worldwide in creating, reviewing, and implementing
              evidence-informed health interventions.
            </p>

            <div className="space-y-4 mb-8">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-secondary rounded-full flex items-center justify-center">
                  <Users className="w-4 h-4 text-black" />
                </div>
                <span>500+ Health Professionals</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-secondary rounded-full flex items-center justify-center">
                  <FileText className="w-4 h-4 text-black" />
                </div>
                <span>1,200+ Evidence-Informed Contents</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-secondary rounded-full flex items-center justify-center">
                  <Heart className="w-4 h-4 text-black" />
                </div>
                <span>50+ Countries Reached</span>
              </div>
            </div>

            <Badge className="bg-secondary text-black text-sm px-4 py-2">🌍 One Health Society Partnership</Badge>
          </div>
        </div>

        {/* Background Image */}
        <div className="absolute right-0 top-1/2 transform -translate-y-1/2 opacity-20">
          <Image
            src="/images/global-health-network.jpg"
            alt="Global Health Network"
            width={400}
            height={300}
            className="animate-float"
          />
        </div>
      </div>
    </div>
  )
}
