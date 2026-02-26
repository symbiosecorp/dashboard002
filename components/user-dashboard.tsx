"use client"

import { useState } from "react"
import { useProjectsByUser } from "@/hooks/use-projects"
import { ProjectCard } from "@/components/project-card"
import { ProjectDetail } from "@/components/project-detail"
import { User, LogOut, Inbox } from "lucide-react"
import { Button } from "@/components/ui/button"

interface UserDashboardProps {
  onLogout: () => void
}

const SIMULATED_USER = {
  name: "Carlos Lopez",
  email: "carlos@empresa.com",
}

export function UserDashboard({ onLogout }: UserDashboardProps) {
  const projects = useProjectsByUser(SIMULATED_USER.email)
  const [selectedProject, setSelectedProject] = useState<string | null>(null)

  if (selectedProject) {
    return (
      <div className="min-h-screen bg-background p-4 sm:p-8">
        <ProjectDetail
          projectId={selectedProject}
          role="user"
          currentUser={SIMULATED_USER.name}
          onBack={() => setSelectedProject(null)}
        />
      </div>
    )
  }

  const now = Date.now()
  const overdueCount = projects.filter((p) => p.status !== "completed" && new Date(p.deadline).getTime() <= now).length

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-10 border-b border-border bg-background/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-chart-2/10 border border-chart-2/20">
              <User className="h-5 w-5 text-chart-2" />
            </div>
            <div>
              <h1 className="text-lg font-bold text-foreground">{SIMULATED_USER.name}</h1>
              <p className="text-xs text-muted-foreground">{SIMULATED_USER.email}</p>
            </div>
          </div>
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
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-8">
        {overdueCount > 0 && (
          <div className="mb-6 flex items-center gap-3 rounded-xl border border-danger/30 bg-danger/5 p-4">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-danger/10 text-danger">
              <Inbox className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-medium text-danger">
                Tienes {overdueCount} proyecto{overdueCount > 1 ? "s" : ""} vencido{overdueCount > 1 ? "s" : ""}
              </p>
              <p className="text-xs text-muted-foreground">Revisa los proyectos marcados en rojo</p>
            </div>
          </div>
        )}

        <div className="mb-6">
          <h2 className="text-xl font-bold text-foreground">Mis Proyectos</h2>
          <p className="text-sm text-muted-foreground mt-1">
            {projects.length} proyecto{projects.length !== 1 ? "s" : ""} asignado{projects.length !== 1 ? "s" : ""}
          </p>
        </div>

        {projects.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <Inbox className="h-12 w-12 text-muted-foreground/30 mb-4" />
            <p className="text-muted-foreground">No tienes proyectos asignados</p>
            <p className="text-xs text-muted-foreground mt-1">Los proyectos apareceran aqui cuando un admin te asigne uno</p>
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {projects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                role="user"
                onSelect={setSelectedProject}
              />
            ))}
          </div>
        )}
      </main>
    </div>
  )
}
