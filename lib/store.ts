export type Role = "admin" | "user"

export interface Comment {
  id: string
  author: string
  role: Role
  content: string
  createdAt: string
}

export interface Project {
  id: string
  name: string
  description: string
  assignedTo: string
  assignedEmail: string
  deadline: string
  createdAt: string
  status: "active" | "completed" | "overdue"
  comments: Comment[]
}

const STORAGE_KEY = "pm-dashboard-projects"

function generateId(): string {
  return Math.random().toString(36).substring(2, 9) + Date.now().toString(36)
}

function getInitialProjects(): Project[] {
  if (typeof window === "undefined") return []
  const stored = localStorage.getItem(STORAGE_KEY)
  if (stored) {
    try {
      return JSON.parse(stored)
    } catch {
      return []
    }
  }

  const now = new Date()
  const sample: Project[] = [
    {
      id: generateId(),
      name: "Rediseno del sitio web",
      description: "Actualizar la interfaz de usuario del sitio principal con el nuevo sistema de diseno.",
      assignedTo: "Carlos Lopez",
      assignedEmail: "carlos@empresa.com",
      deadline: new Date(now.getTime() + 2 * 24 * 60 * 60 * 1000).toISOString(),
      createdAt: new Date(now.getTime() - 5 * 24 * 60 * 60 * 1000).toISOString(),
      status: "active",
      comments: [
        {
          id: generateId(),
          author: "Carlos Lopez",
          role: "user",
          content: "Ya tengo listos los mockups de la pagina principal. Los subo manana.",
          createdAt: new Date(now.getTime() - 1 * 24 * 60 * 60 * 1000).toISOString(),
        },
      ],
    },
    {
      id: generateId(),
      name: "API de pagos",
      description: "Integrar la pasarela de pagos con Stripe para el sistema de suscripciones.",
      assignedTo: "Maria Garcia",
      assignedEmail: "maria@empresa.com",
      deadline: new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000).toISOString(),
      createdAt: new Date(now.getTime() - 3 * 24 * 60 * 60 * 1000).toISOString(),
      status: "active",
      comments: [],
    },
    {
      id: generateId(),
      name: "App movil - fase 1",
      description: "Desarrollar las pantallas principales de la aplicacion movil en React Native.",
      assignedTo: "Carlos Lopez",
      assignedEmail: "carlos@empresa.com",
      deadline: new Date(now.getTime() - 1 * 24 * 60 * 60 * 1000).toISOString(),
      createdAt: new Date(now.getTime() - 10 * 24 * 60 * 60 * 1000).toISOString(),
      status: "overdue",
      comments: [
        {
          id: generateId(),
          author: "Carlos Lopez",
          role: "user",
          content: "Necesito mas tiempo, estoy bloqueado en la autenticacion.",
          createdAt: new Date(now.getTime() - 2 * 24 * 60 * 60 * 1000).toISOString(),
        },
        {
          id: generateId(),
          author: "Admin",
          role: "admin",
          content: "Te envio documentacion adicional. Revisemos manana.",
          createdAt: new Date(now.getTime() - 1 * 24 * 60 * 60 * 1000).toISOString(),
        },
      ],
    },
    {
      id: generateId(),
      name: "Sistema de reportes",
      description: "Crear dashboard de reportes con graficas de ventas mensuales y KPIs.",
      assignedTo: "Maria Garcia",
      assignedEmail: "maria@empresa.com",
      deadline: new Date(now.getTime() + 14 * 24 * 60 * 60 * 1000).toISOString(),
      createdAt: new Date(now.getTime() - 1 * 24 * 60 * 60 * 1000).toISOString(),
      status: "active",
      comments: [],
    },
  ]
  localStorage.setItem(STORAGE_KEY, JSON.stringify(sample))
  return sample
}

let listeners: (() => void)[] = []
let projects: Project[] = []

function emitChange() {
  if (typeof window !== "undefined") {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(projects))
  }
  for (const listener of listeners) {
    listener()
  }
}

export const projectStore = {
  init() {
    if (projects.length === 0) {
      projects = getInitialProjects()
    }
  },

  getProjects(): Project[] {
    return projects
  },

  getProjectsByUser(email: string): Project[] {
    return projects.filter((p) => p.assignedEmail === email)
  },

  getProject(id: string): Project | undefined {
    return projects.find((p) => p.id === id)
  },

  addProject(data: Omit<Project, "id" | "createdAt" | "comments" | "status">): Project {
    const project: Project = {
      ...data,
      id: generateId(),
      createdAt: new Date().toISOString(),
      status: "active",
      comments: [],
    }
    projects = [project, ...projects]
    emitChange()
    return project
  },

  deleteProject(id: string) {
    projects = projects.filter((p) => p.id !== id)
    emitChange()
  },

  addComment(projectId: string, author: string, role: Role, content: string) {
    projects = projects.map((p) => {
      if (p.id === projectId) {
        return {
          ...p,
          comments: [
            ...p.comments,
            {
              id: generateId(),
              author,
              role,
              content,
              createdAt: new Date().toISOString(),
            },
          ],
        }
      }
      return p
    })
    emitChange()
  },

  toggleStatus(id: string) {
    projects = projects.map((p) => {
      if (p.id === id) {
        return {
          ...p,
          status: p.status === "completed" ? "active" : "completed",
        }
      }
      return p
    })
    emitChange()
  },

  subscribe(listener: () => void) {
    listeners = [...listeners, listener]
    return () => {
      listeners = listeners.filter((l) => l !== listener)
    }
  },
}
