"use client"

import { useState } from "react"
import { useProjects } from "@/hooks/use-projects"
import { ProjectCard } from "@/components/project-card"
import { ProjectDetail } from "@/components/project-detail"
import { NewProjectDialog } from "@/components/new-project-dialog"
import { Shield, LayoutGrid, Clock, CheckCircle2, AlertTriangle, LogOut } from "lucide-react"
import { Button } from "@/components/ui/button"

interface AdminDashboardProps {
  onLogout: () => void
}

export function AdminDashboard({ onLogout }: AdminDashboardProps) {
  const projects = useProjects()
  const [selectedProject, setSelectedProject] = useState<string | null>(null)
  const [filter, setFilter] = useState<"all" | "active" | "overdue" | "completed">("all")

  if (selectedProject) {
    return (
      <div className="min-h-screen bg-background p-4 sm:p-8">
        <ProjectDetail
          projectId={selectedProject}
          role="admin"
          currentUser="Admin"
          onBack={() => setSelectedProject(null)}
        />
      </div>
    )
  }

  const now = Date.now()
  const activeCount = projects.filter((p) => p.status !== "completed" && new Date(p.deadline).getTime() > now).length
  const overdueCount = projects.filter((p) => p.status !== "completed" && new Date(p.deadline).getTime() <= now).length
  const completedCount = projects.filter((p) => p.status === "completed").length

  const filteredProjects = projects.filter((p) => {
    if (filter === "all") return true
    if (filter === "active") return p.status !== "completed" && new Date(p.deadline).getTime() > now
    if (filter === "overdue") return p.status !== "completed" && new Date(p.deadline).getTime() <= now
    if (filter === "completed") return p.status === "completed"
    return true
  })

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-10 border-b border-border bg-background/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary/10 border border-primary/20">
              <Shield className="h-5 w-5 text-primary" />
            </div>
            <div>
              <h1 className="text-lg font-bold text-foreground">Panel de Administrador</h1>
              <p className="text-xs text-muted-foreground">Gestion de proyectos y deadlines</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <NewProjectDialog />
            <Button
              variant="ghost"
              size="icon"
              onClick={onLogout}
              className="text-muted-foreground hover:text-foreground"
              title="Cerrar sesion"
            >
              <LogOut className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-8">

        {filteredProjects.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <LayoutGrid className="h-12 w-12 text-muted-foreground/30 mb-4" />
            <p className="text-muted-foreground">No hay proyectos en esta categoria</p>
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filteredProjects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                role="admin"
                onSelect={setSelectedProject}
              />
            ))}
          </div>
        )}
      </main>
    </div>
  )
}

function StatsCard({
  label,
  value,
  icon: Icon,
  active,
  onClick,
  color,
}: {
  label: string
  value: number
  icon: typeof LayoutGrid
  active: boolean
  onClick: () => void
  color: string
}) {
  const colorMap: Record<string, { bg: string; border: string; text: string; activeBg: string }> = {
    primary: {
      bg: "bg-primary/5",
      border: "border-primary/20",
      text: "text-primary",
      activeBg: "bg-primary/10",
    },
    success: {
      bg: "bg-success/5",
      border: "border-success/20",
      text: "text-success",
      activeBg: "bg-success/10",
    },
    danger: {
      bg: "bg-danger/5",
      border: "border-danger/20",
      text: "text-danger",
      activeBg: "bg-danger/10",
    },
    "chart-2": {
      bg: "bg-chart-2/5",
      border: "border-chart-2/20",
      text: "text-chart-2",
      activeBg: "bg-chart-2/10",
    },
  }
  const c = colorMap[color] || colorMap.primary

  return (
    <button
      onClick={onClick}
      className={`flex items-center gap-4 rounded-xl border p-4 transition-all duration-200 text-left ${
        active ? `${c.activeBg} ${c.border}` : `bg-card border-border hover:${c.bg}`
      }`}
    >
      <div className={`flex h-10 w-10 items-center justify-center rounded-lg ${c.bg} ${c.text}`}>
        <Icon className="h-5 w-5" />
      </div>
      <div>
        <p className="text-2xl font-bold tabular-nums text-foreground">{value}</p>
        <p className="text-xs text-muted-foreground">{label}</p>
      </div>
    </button>
  )
}
