"use client"

import { useState } from "react"
import { useProject, useProjectActions } from "@/hooks/use-projects"
import { DeadlineTimer } from "@/components/deadline-timer"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { ArrowLeft, Send, User, Shield, Calendar, Mail } from "lucide-react"
import { cn } from "@/lib/utils"

interface ProjectDetailProps {
  projectId: string
  role: "admin" | "user"
  currentUser: string
  onBack: () => void
}

export function ProjectDetail({ projectId, role, currentUser, onBack }: ProjectDetailProps) {
  const project = useProject(projectId)
  const { addComment } = useProjectActions()
  const [comment, setComment] = useState("")

  if (!project) {
    return (
      <div className="flex flex-col items-center justify-center py-20">
        <p className="text-muted-foreground">Proyecto no encontrado</p>
        <Button variant="ghost" onClick={onBack} className="mt-4 text-primary">
          Volver
        </Button>
      </div>
    )
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!comment.trim()) return
    addComment(projectId, currentUser, role, comment.trim())
    setComment("")
  }

  const deadlineDate = new Date(project.deadline)
  const createdDate = new Date(project.createdAt)

  return (
    <div className="mx-auto max-w-3xl">
      <button
        onClick={onBack}
        className="mb-6 flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
      >
        <ArrowLeft className="h-4 w-4" />
        Volver a proyectos
      </button>

      <div className="rounded-xl border border-border bg-card p-6 mb-6">
        <div className="flex items-start justify-between gap-4 mb-4">
          <div>
            <h1 className="text-2xl font-bold text-foreground text-balance">{project.name}</h1>
            <p className="mt-2 text-muted-foreground leading-relaxed">{project.description}</p>
          </div>
          {project.status === "completed" && (
            <span className="shrink-0 rounded-full bg-success/10 border border-success/30 px-3 py-1 text-xs font-medium text-success">
              Completado
            </span>
          )}
        </div>

        <div className="grid gap-3 sm:grid-cols-3 mb-6">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <User className="h-4 w-4 text-primary" />
            <span>Asignado a: <span className="text-foreground font-medium">{project.assignedTo}</span></span>
          </div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Mail className="h-4 w-4 text-primary" />
            <span className="truncate">{project.assignedEmail}</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Calendar className="h-4 w-4 text-primary" />
            <span>Creado: {createdDate.toLocaleDateString("es-MX")}</span>
          </div>
        </div>

        <div className="border-t border-border pt-5">
          <h3 className="text-sm font-medium text-muted-foreground mb-3">Tiempo restante</h3>
          <DeadlineTimer deadline={project.deadline} status={project.status} />
          <p className="mt-3 text-sm text-muted-foreground">
            Fecha limite: {deadlineDate.toLocaleDateString("es-MX", { weekday: "long", year: "numeric", month: "long", day: "numeric" })} a las {deadlineDate.toLocaleTimeString("es-MX", { hour: "2-digit", minute: "2-digit" })}
          </p>
        </div>
      </div>

      <div className="rounded-xl border border-border bg-card p-6">
        <h2 className="text-lg font-semibold text-foreground mb-4">
          Comentarios y notas ({project.comments.length})
        </h2>

        {project.comments.length === 0 ? (
          <div className="py-8 text-center text-muted-foreground text-sm">
            No hay comentarios todavia. Se el primero en escribir una nota.
          </div>
        ) : (
          <div className="space-y-4 mb-6 max-h-[400px] overflow-y-auto pr-1">
            {project.comments.map((c) => {
              const isAdmin = c.role === "admin"
              return (
                <div
                  key={c.id}
                  className={cn(
                    "rounded-lg border p-4 transition-colors",
                    isAdmin
                      ? "border-primary/20 bg-primary/5"
                      : "border-chart-2/20 bg-chart-2/5"
                  )}
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      {isAdmin ? (
                        <Shield className="h-3.5 w-3.5 text-primary" />
                      ) : (
                        <User className="h-3.5 w-3.5 text-chart-2" />
                      )}
                      <span className={cn("text-sm font-medium", isAdmin ? "text-primary" : "text-chart-2")}>
                        {c.author}
                      </span>
                      <span className={cn(
                        "rounded-full px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider",
                        isAdmin ? "bg-primary/10 text-primary" : "bg-chart-2/10 text-chart-2"
                      )}>
                        {isAdmin ? "Admin" : "Usuario"}
                      </span>
                    </div>
                    <span className="text-xs text-muted-foreground">
                      {new Date(c.createdAt).toLocaleDateString("es-MX", {
                        day: "numeric",
                        month: "short",
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </span>
                  </div>
                  <p className="text-sm text-foreground leading-relaxed">{c.content}</p>
                </div>
              )
            })}
          </div>
        )}

        <form onSubmit={handleSubmit} className="flex gap-3">
          <Textarea
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            placeholder={role === "admin" ? "Escribe una nota como administrador..." : "Escribe un comentario o nota..."}
            className="bg-secondary border-border text-foreground placeholder:text-muted-foreground min-h-[60px] flex-1 resize-none"
          />
          <Button
            type="submit"
            disabled={!comment.trim()}
            className="self-end bg-primary text-primary-foreground hover:bg-primary/90 gap-2"
          >
            <Send className="h-4 w-4" />
            <span className="sr-only sm:not-sr-only">Enviar</span>
          </Button>
        </form>
      </div>
    </div>
  )
}
