"use client"

import type { Project } from "@/lib/store"
import { DeadlineTimer } from "@/components/deadline-timer"
import { cn } from "@/lib/utils"
import { MessageSquare, User, Trash2, CheckCircle2, RotateCcw } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useProjectActions } from "@/hooks/use-projects"

interface ProjectCardProps {
  project: Project
  role: "admin" | "user"
  onSelect: (id: string) => void
}

export function ProjectCard({ project, role, onSelect }: ProjectCardProps) {
  const { deleteProject, toggleStatus } = useProjectActions()

  const timeLeft = new Date(project.deadline).getTime() - Date.now()
  const days = Math.floor(timeLeft / (1000 * 60 * 60 * 24))

  let cardBorder = "border-border"
  let cardGlow = ""

  if (project.status === "completed") {
    cardBorder = "border-success/30"
  } else if (timeLeft <= 0) {
    cardBorder = "border-danger/50"
    cardGlow = "shadow-[0_0_20px_oklch(0.55_0.22_27/0.12)]"
  } else if (days < 1) {
    cardBorder = "border-danger/30"
    cardGlow = "shadow-[0_0_15px_oklch(0.55_0.22_27/0.08)]"
  } else if (days < 3) {
    cardBorder = "border-warning/30"
    cardGlow = "shadow-[0_0_15px_oklch(0.75_0.18_80/0.08)]"
  }

  return (
    <div
      className={cn(
        "group relative rounded-xl border bg-card p-5 transition-all duration-300 hover:bg-card/80",
        cardBorder,
        cardGlow,
        "cursor-pointer"
      )}
      onClick={() => onSelect(project.id)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault()
          onSelect(project.id)
        }
      }}
    >
      {role === "admin" && (
        <div className="absolute top-3 right-3 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
          <Button
            size="icon"
            variant="ghost"
            className="h-8 w-8 text-muted-foreground hover:text-success hover:bg-success/10"
            onClick={(e) => {
              e.stopPropagation()
              toggleStatus(project.id)
            }}
            title={project.status === "completed" ? "Reactivar" : "Marcar completo"}
          >
            {project.status === "completed" ? (
              <RotateCcw className="h-4 w-4" />
            ) : (
              <CheckCircle2 className="h-4 w-4" />
            )}
          </Button>
          <Button
            size="icon"
            variant="ghost"
            className="h-8 w-8 text-muted-foreground hover:text-danger hover:bg-danger/10"
            onClick={(e) => {
              e.stopPropagation()
              deleteProject(project.id)
            }}
            title="Eliminar proyecto"
          >
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      )}

      <div className="mb-3">
        <h3 className="text-base font-semibold text-foreground pr-16 line-clamp-1">{project.name}</h3>
        <p className="mt-1 text-sm text-muted-foreground line-clamp-2">{project.description}</p>
      </div>

      <div className="mb-4">
        <DeadlineTimer deadline={project.deadline} compact status={project.status} />
      </div>

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <User className="h-3.5 w-3.5" />
          <span className="truncate max-w-[120px]">{project.assignedTo}</span>
        </div>
        <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
          <MessageSquare className="h-3.5 w-3.5" />
          <span>{project.comments.length}</span>
        </div>
      </div>
    </div>
  )
}
