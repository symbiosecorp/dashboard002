"use client"

import { useState, useEffect } from "react"
import { RoleSelector } from "@/components/role-selector"
import { AdminDashboard } from "@/components/admin-dashboard"
import { UserDashboard } from "@/components/user-dashboard"
import { projectStore, type Role } from "@/lib/store"

export default function Home() {
  const [role, setRole] = useState<Role | null>(null)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    projectStore.init()
    setMounted(true)
  }, [])

  if (!mounted) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-primary border-t-transparent" />
      </div>
    )
  }

  if (!role) {
    return <RoleSelector onSelect={setRole} />
  }

  if (role === "admin") {
    return <AdminDashboard onLogout={() => setRole(null)} />
  }

  return <UserDashboard onLogout={() => setRole(null)} />
}
