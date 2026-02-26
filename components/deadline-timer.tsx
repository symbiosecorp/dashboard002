"use client"

import { useEffect, useState } from "react"
import { cn } from "@/lib/utils"
import { Clock, AlertTriangle, CheckCircle2 } from "lucide-react"

interface DeadlineTimerProps {
  deadline: string
  compact?: boolean
  status?: string
}

function getTimeRemaining(deadline: string) {
  const total = new Date(deadline).getTime() - Date.now()
  const seconds = Math.floor((total / 1000) % 60)
  const minutes = Math.floor((total / 1000 / 60) % 60)
  const hours = Math.floor((total / (1000 * 60 * 60)) % 24)
  const days = Math.floor(total / (1000 * 60 * 60 * 24))
  return { total, days, hours, minutes, seconds }
}

type Urgency = "safe" | "warning" | "danger" | "overdue" | "completed"

function getUrgency(deadline: string, status?: string): Urgency {
  if (status === "completed") return "completed"
  const { total, days } = getTimeRemaining(deadline)
  if (total <= 0) return "overdue"
  if (days < 1) return "danger"
  if (days < 3) return "warning"
  return "safe"
}

const urgencyConfig: Record<Urgency, { bg: string; border: string; text: string; glow: string; icon: typeof Clock }> = {
  safe: {
    bg: "bg-success/10",
    border: "border-success/30",
    text: "text-success",
    glow: "shadow-[0_0_15px_oklch(0.7_0.17_152/0.2)]",
    icon: Clock,
  },
  warning: {
    bg: "bg-warning/10",
    border: "border-warning/30",
    text: "text-warning",
    glow: "shadow-[0_0_15px_oklch(0.75_0.18_80/0.2)]",
    icon: Clock,
  },
  danger: {
    bg: "bg-danger/10",
    border: "border-danger/30",
    text: "text-danger",
    glow: "shadow-[0_0_15px_oklch(0.55_0.22_27/0.2)]",
    icon: AlertTriangle,
  },
  overdue: {
    bg: "bg-danger/20",
    border: "border-danger/50",
    text: "text-danger",
    glow: "shadow-[0_0_20px_oklch(0.55_0.22_27/0.35)]",
    icon: AlertTriangle,
  },
  completed: {
    bg: "bg-success/10",
    border: "border-success/30",
    text: "text-success",
    glow: "",
    icon: CheckCircle2,
  },
}

export function DeadlineTimer({ deadline, compact = false, status }: DeadlineTimerProps) {
  const [time, setTime] = useState(getTimeRemaining(deadline))
  const [urgency, setUrgency] = useState<Urgency>(getUrgency(deadline, status))

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(getTimeRemaining(deadline))
      setUrgency(getUrgency(deadline, status))
    }, 1000)
    return () => clearInterval(interval)
  }, [deadline, status])

  const config = urgencyConfig[urgency]
  const Icon = config.icon

  if (urgency === "completed") {
    return (
      <div className={cn("flex items-center gap-2 rounded-lg border px-3 py-2", config.bg, config.border, config.text)}>
        <Icon className="h-4 w-4" />
        <span className="text-sm font-medium">Completado</span>
      </div>
    )
  }

  if (compact) {
    return (
      <div
        className={cn(
          "flex items-center gap-2 rounded-lg border px-3 py-1.5 transition-all duration-500",
          config.bg,
          config.border,
          config.text,
          config.glow
        )}
      >
        <Icon className={cn("h-3.5 w-3.5", urgency === "danger" || urgency === "overdue" ? "animate-pulse" : "")} />
        <span className="text-xs font-mono font-medium tabular-nums">
          {time.total <= 0
            ? `Vencido hace ${Math.abs(time.days)}d ${Math.abs(time.hours)}h`
            : `${time.days}d ${time.hours}h ${time.minutes}m`}
        </span>
      </div>
    )
  }

  return (
    <div
      className={cn(
        "rounded-xl border p-4 transition-all duration-500",
        config.bg,
        config.border,
        config.glow
      )}
    >
      <div className={cn("flex items-center gap-2 mb-3", config.text)}>
        <Icon className={cn("h-5 w-5", urgency === "danger" || urgency === "overdue" ? "animate-pulse" : "")} />
        <span className="text-sm font-medium">
          {urgency === "overdue" ? "Proyecto vencido" : urgency === "danger" ? "Urgente" : urgency === "warning" ? "Proximo a vencer" : "En tiempo"}
        </span>
      </div>
      <div className="flex items-center gap-3">
        <TimeBlock value={time.total <= 0 ? Math.abs(time.days) : time.days} label="Dias" urgency={urgency} />
        <span className={cn("text-2xl font-bold", config.text)}>:</span>
        <TimeBlock value={time.total <= 0 ? Math.abs(time.hours) : time.hours} label="Horas" urgency={urgency} />
        <span className={cn("text-2xl font-bold", config.text)}>:</span>
        <TimeBlock value={time.total <= 0 ? Math.abs(time.minutes) : time.minutes} label="Min" urgency={urgency} />
        <span className={cn("text-2xl font-bold", config.text)}>:</span>
        <TimeBlock value={time.total <= 0 ? Math.abs(time.seconds) : time.seconds} label="Seg" urgency={urgency} />
      </div>
      {time.total <= 0 && (
        <p className={cn("mt-2 text-xs font-medium", config.text)}>Tiempo excedido</p>
      )}
    </div>
  )
}

function TimeBlock({ value, label, urgency }: { value: number; label: string; urgency: Urgency }) {
  const config = urgencyConfig[urgency]
  return (
    <div className="flex flex-col items-center">
      <div
        className={cn(
          "flex h-14 w-14 items-center justify-center rounded-lg border font-mono text-2xl font-bold tabular-nums",
          config.bg,
          config.border,
          config.text
        )}
      >
        {String(value).padStart(2, "0")}
      </div>
      <span className="mt-1 text-[10px] uppercase tracking-wider text-muted-foreground">{label}</span>
    </div>
  )
}
