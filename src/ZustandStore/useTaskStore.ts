import { create } from "zustand";
import type { Filters, Status, Task } from "../types/task";
import { persist } from "zustand/middleware";

const uid = () => Math.random().toString(36).slice(2, 10);

const seed: Task[] = [
  {
    id: uid(),
    title: "Set Up project tooling",
    description: "Intializing Tailwind, zustand",
    priority: "high",
    status: "todo",
    dueDate: new Date(Date.now() + 86400000).toISOString().slice(0, 10),
    tags: ["setup", "ui"],
    createdAt: new Date().toISOString(),
  },
  {
    id: uid(),
    title: "Write README",
    description: "Document features and usage.",
    priority: "low",
    status: "done",
    tags: ["docs"],
    createdAt: new Date().toISOString(),
    completedAt: new Date().toISOString(),
  },
];

interface TaskStore {
  tasks: Task[];
  filters: Filters;
  addTask: (t: Omit<Task, "id" | "createdAt">) => void;
  updateTask: (id: string, patch: Partial<Task>) => void;
  removeTask: (id: string) => void;
  clearCompleted: () => void;
  setFilters: (f: Partial<Filters>) => void;
  moveStatus: (id: string, to: Status) => void;
  reset: () => void;
}

export const useTaskStore = create<TaskStore>()(
  persist(
    (set) => ({
      tasks: seed,
      filters: {
        query: "",
        status: "all",
        priority: "all",
        tag: "all",
        sort: "created",
      },
      addTask: (t) =>
        set((s) => ({
          tasks: [
            { ...t, id: uid(), createdAt: new Date().toISOString() },
            ...s.tasks,
          ],
        })),
      updateTask: (id, patch) =>
        set((s) => ({
          tasks: s.tasks.map((e) => (e.id === id ? { ...e, ...patch } : e)),
        })),

      removeTask: (id) =>
        set((s) => ({ tasks: s.tasks.filter((e) => e.id !== id) })),

      clearCompleted: () =>
        set((s) => ({
          tasks: s.tasks.filter((t) => t.status !== "done"),
        })),

      setFilters: (f) => set((s) => ({ filters: { ...s.filters, ...f } })),

      moveStatus: (id, to) =>
        set((s) => ({
          tasks: s.tasks.map((t) =>
            t.id === id
              ? {
                  ...t,
                  status: to,
                  completedAt:
                    to === "done" ? new Date().toISOString() : undefined,
                }
              : t
          ),
        })),
      reset: () => set({ tasks: seed }),
    }),
    { name: "task-manager-state" }
  )
);
