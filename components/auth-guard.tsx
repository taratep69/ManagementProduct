"use client"

import type React from "react"

import { useEffect, useState } from "react"
import { useRouter, usePathname } from "next/navigation"

export function AuthGuard({ children }: { children: React.ReactNode }) {
  const router = useRouter()
  const pathname = usePathname()
  const [isChecking, setIsChecking] = useState(true)

  useEffect(() => {
    console.log("[v0] AuthGuard checking authentication for path:", pathname)
    const isAuthenticated = localStorage.getItem("isAuthenticated")
    const isLoginPage = pathname === "/login"

    console.log("[v0] Is authenticated:", isAuthenticated)
    console.log("[v0] Is login page:", isLoginPage)

    if (!isAuthenticated && !isLoginPage && pathname !== "/") {
      console.log("[v0] Not authenticated, redirecting to login")
      router.push("/login")
    } else if (isAuthenticated && isLoginPage) {
      console.log("[v0] Already authenticated, redirecting to dashboard")
      router.push("/dashboard")
    } else {
      setIsChecking(false)
    }
  }, [pathname, router])

  if (isChecking) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    )
  }

  return <>{children}</>
}
