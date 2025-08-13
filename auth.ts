"use client"

import type React from "react"
import { createContext, useContext, useEffect, useState } from "react"

interface Employee {
  id: string
  email: string
  first_name: string
  last_name: string
  position: string
  department: string
  monthly_salary: number
  is_admin: boolean
  is_active: boolean
}

interface AuthContextType {
  user: Employee | null
  isLoading: boolean
  signOut: () => void
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  isLoading: true,
  signOut: () => {},
})

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<Employee | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // For demo purposes, set a default admin user
    const demoUser: Employee = {
      id: "1",
      email: "admin@company.com",
      first_name: "Admin",
      last_name: "User",
      position: "Finance Manager",
      department: "Finance",
      monthly_salary: 75000,
      is_admin: true,
      is_active: true,
    }
    setUser(demoUser)
    setIsLoading(false)
  }, [])

  const signOut = () => {
    setUser(null)
    window.location.href = "/"
  }

  return <AuthContext.Provider value={{ user, isLoading, signOut }}>{children}</AuthContext.Provider>
}

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
