"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { useAuth } from "@/contexts/auth-context"
import { AuthForm } from "@/components/auth-form"

export default function LoginPage() {
  const { login, user, isLoading } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (user) {
      router.push("/dashboard")
    }
  }, [user, router])

  const handleLogin = async (data: { email: string; password: string }) => {
    const success = await login(data.email, data.password)
    if (success) {
      router.push("/dashboard")
    }
    return success
  }

  if (user) {
    return null // Will redirect
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-500/10 via-rose-500/10 to-orange-400/10 flex items-center justify-center p-4">
      <div className="w-full max-w-md space-y-6">
        {/* Logo */}
        <div className="text-center">
          <Link href="/" className="inline-flex items-center space-x-2">
            <div className="w-10 h-10 bg-gradient-to-r from-red-500 via-rose-500 to-orange-400 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold">H</span>
            </div>
            <span className="text-2xl font-bold text-foreground">HayoTracker</span>
          </Link>
        </div>

        <AuthForm mode="login" onSubmit={handleLogin} isLoading={isLoading} />

        <div className="text-center">
          <p className="text-muted-foreground">
            Don't have an account?{" "}
            <Link href="/signup" className="text-red-500 hover:text-red-600 font-medium">
              Sign up
            </Link>
          </p>
        </div>

        <div className="text-center">
          <Link href="/" className="text-muted-foreground hover:text-foreground text-sm">
            ← Back to home
          </Link>
        </div>
      </div>
    </div>
  )
}
