"use client"

import { useState, useEffect, useCallback } from "react"
import { projectStore, type Project } from "@/lib/store"

function useStoreSubscription<T>(selector: () => T): T {
  const [state, setState] = useState<T>(selector)

  useEffect(() => {
    setState(selector())
    const unsub = projectStore.subscribe(() => {
      setState(selector())
    })
    return unsub
  }, [selector])

  return state
}

export function useProjects() {
  const selector = useCallback(() => projectStore.getProjects(), [])
  return useStoreSubscription<Project[]>(selector)
}

export function useProjectsByUser(email: string) {
  const selector = useCallback(() => projectStore.getProjectsByUser(email), [email])
  return useStoreSubscription<Project[]>(selector)
}

export function useProject(id: string) {
  const selector = useCallback(() => projectStore.getProject(id), [id])
  return useStoreSubscription<Project | undefined>(selector)
}

export function useProjectActions() {
  const addProject = useCallback(
    (data: Omit<Project, "id" | "createdAt" | "comments" | "status">) => {
      return projectStore.addProject(data)
    },
    []
  )

  const deleteProject = useCallback((id: string) => {
    projectStore.deleteProject(id)
  }, [])

  const addComment = useCallback(
    (projectId: string, author: string, role: "admin" | "user", content: string) => {
      projectStore.addComment(projectId, author, role, content)
    },
    []
  )

  const toggleStatus = useCallback((id: string) => {
    projectStore.toggleStatus(id)
  }, [])

  return { addProject, deleteProject, addComment, toggleStatus }
}
