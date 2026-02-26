"use client"

import { Shield, User } from "lucide-react"
import { cn } from "@/lib/utils"

interface RoleSelectorProps {
  onSelect: (role: "admin" | "user") => void
}

export function RoleSelector({ onSelect }: RoleSelectorProps) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background p-4">
      <div className="w-full max-w-lg">
        <div className="mb-10 text-center">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 border border-primary/20">
            <Shield className="h-7 w-7 text-primary" />
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-foreground text-balance">
            Project Manager
          </h1>
          <p className="mt-2 text-muted-foreground">
            Selecciona tu rol para continuar
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <button
            onClick={() => onSelect("admin")}
            className={cn(
              "group relative flex flex-col items-center gap-4 rounded-xl border border-border bg-card p-8",
              "transition-all duration-300 hover:border-primary/50 hover:bg-primary/5",
              "hover:shadow-[0_0_30px_oklch(0.65_0.2_265/0.15)]",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            )}
          >
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10 border border-primary/20 transition-all duration-300 group-hover:bg-primary/20 group-hover:scale-110">
              <Shield className="h-8 w-8 text-primary" />
            </div>
            <div className="text-center">
              <h2 className="text-lg font-semibold text-foreground">Administrador</h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Crea proyectos, asigna deadlines y revisa comentarios
              </p>
            </div>
          </button>

          <button
            onClick={() => onSelect("user")}
            className={cn(
              "group relative flex flex-col items-center gap-4 rounded-xl border border-border bg-card p-8",
              "transition-all duration-300 hover:border-chart-2/50 hover:bg-chart-2/5",
              "hover:shadow-[0_0_30px_oklch(0.7_0.17_162/0.15)]",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            )}
          >
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-chart-2/10 border border-chart-2/20 transition-all duration-300 group-hover:bg-chart-2/20 group-hover:scale-110">
              <User className="h-8 w-8 text-chart-2" />
            </div>
            <div className="text-center">
              <h2 className="text-lg font-semibold text-foreground">Usuario</h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Visualiza tus proyectos asignados y agrega notas
              </p>
            </div>
          </button>
        </div>

        <p className="mt-6 text-center text-xs text-muted-foreground">
          Los roles son simulados para demostracion
        </p>
      </div>
    </div>
  )
}
