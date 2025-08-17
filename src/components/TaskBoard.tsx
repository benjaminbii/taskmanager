import { useMemo } from "react";
import { useTaskStore } from "../ZustandStore/useTaskStore";
import type { Status, Task, Priority } from "../types/task";
import { AnimatePresence } from "framer-motion";
import EmptyState from "./EmptyState";
import TaskCard from "./TaskCard";

const TaskBoard = ({ onEdit }: { onEdit: (t: Task) => void }) => {
  const { tasks, filters } = useTaskStore();

  const filtered = useMemo(() => {
    let list = [...tasks];

    // Search filter
    if (filters.query) {
      const q = filters.query.toLowerCase();
      list = list.filter((t) =>
        [t.title, t.description, ...(t.tags ?? [])]
          .filter(Boolean)
          .some((field) => field!.toLowerCase().includes(q))
      );
    }

    // Status filter
    if (filters.status !== "all") {
      list = list.filter((t) => t.status === filters.status);
    }

    // Priority filter
    if (filters.priority !== "all") {
      list = list.filter((t) => t.priority === filters.priority);
    }

    // Tag filter
    if (filters.tag !== "all") {
      list = list.filter((t) => (t.tags ?? []).includes(filters.tag));
    }

    // Sorting
    switch (filters.sort) {
      case "created":
        list.sort(
          (a, b) =>
            new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        );
        break;
      case "due":
        list.sort((a, b) => {
          const aDate = a.dueDate ? new Date(a.dueDate).getTime() : Infinity;
          const bDate = b.dueDate ? new Date(b.dueDate).getTime() : Infinity;
          return aDate - bDate;
        });
        break;
      case "priority":
        const priorityRank: Record<Priority, number> = {
          low: 1,
          medium: 2,
          high: 3,
        };
        list.sort(
          (a, b) => priorityRank[b.priority] - priorityRank[a.priority]
        );
        break;
      default:
        // No sorting for default case
        break;
    }

    return list;
  }, [tasks, filters]);

  const grouped = useMemo(
    () =>
      ({
        todo: filtered.filter((t) => t.status === "todo"),
        inprogress: filtered.filter((t) => t.status === "inprogress"),
        done: filtered.filter((t) => t.status === "done"),
      } as Record<Status, Task[]>),
    [filtered]
  );

  const statusLabels: Record<Status, string> = {
    todo: "To Do",
    inprogress: "In Progress",
    done: "Done",
  };

  return (
    <div className="grid gap-4 md:grid-cols-3">
      {(["todo", "inprogress", "done"] as const).map((status) => (
        <section
          key={status}
          className="rounded-2xl border border-neutral-200 bg-white p-3 shadow-sm dark:border-neutral-800 dark:bg-neutral-950"
        >
          <div className="mb-2 flex items-center justify-between">
            <h2 className="text-sm font-semibold">{statusLabels[status]}</h2>
            <span className="rounded-full bg-neutral-100 px-2 py-0.5 text-xs dark:bg-neutral-800">
              {grouped[status].length}
            </span>
          </div>
          <div className="space-y-3">
            <AnimatePresence mode="wait">
              {grouped[status].length === 0 ? (
                <EmptyState
                  key="empty"
                  title="Nothing here"
                  subtitle="Try changing filters or add a new task."
                />
              ) : (
                grouped[status].map((task) => (
                  <TaskCard key={task.id} task={task} onEdit={onEdit} />
                ))
              )}
            </AnimatePresence>
          </div>
        </section>
      ))}
    </div>
  );
};

export default TaskBoard;
