import { useEffect, useState } from "react";
import type { Priority, Status, Task } from "../types/task";
import { useTaskStore } from "../ZustandStore/useTaskStore";
import { Dialog } from "@radix-ui/themes";
import { X } from "lucide-react";

const TaskForm = ({
  open,
  onOpenChange,
  initial,
}: {
  open: boolean;
  onOpenChange: (v: boolean) => void;
  initial?: Partial<Task> & { id?: string };
}) => {
  const isEdit = Boolean(initial?.id);
  const addTask = useTaskStore((s) => s.addTask);
  const updateTask = useTaskStore((s) => s.updateTask);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState<Priority>("medium");
  const [status, setStatus] = useState<Status>("todo");
  const [dueDate, setDueDate] = useState<string | undefined>("");
  const [tags, setTags] = useState<string>("");

  useEffect(() => {
    setTitle(initial?.title ?? "");
    setDescription(initial?.description ?? "");
    setPriority((initial?.priority as Priority) ?? "medium");
    setStatus((initial?.status as Status) ?? "todo");
    setDueDate(initial?.dueDate);
    setTags((initial?.tags ?? []).join(","));
  }, [initial]);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const payLoad: Omit<Task, "id" | "createdAt"> = {
      title: title.trim(),
      description: description.trim() || undefined,
      priority,
      status,
      dueDate: dueDate || undefined,
      tags: tags
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean),
      completedAt: status === "done" ? new Date().toISOString() : undefined,
    };
    if (!payLoad.title) return;
    if (isEdit && initial?.id) {
      updateTask(initial.id, payLoad);
    } else {
      addTask(payLoad);
    }
    onOpenChange(false);
  };

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Content className="fixed left-1/2 top-1/2 w-[90vw] max-w-xl -translate-x-1/2 -translate-y-1/2 rounded-2xl bg-white p-4 shadow-2xl focus:outline-none dark:bg-neutral-900">
        <div className="flex items-center justify-between gap-3">
          <Dialog.Title className="text-lg font-semibold">
            {isEdit ? "Edit Task" : "New task"}
          </Dialog.Title>
          <Dialog.Close>
            <button
              className="rounded-xl p-2 hover:bg-neutral-100 dark:hover:bg-neutral-800"
              aria-label="Close"
            >
              <X className="h-5 w-5" />
            </button>
          </Dialog.Close>
        </div>

        <form onSubmit={submit} className="mt-3 space-y-3">
          <div>
            <label className="text-sm font-medium">Title</label>
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="What needs to be done?"
              className="mt-1 w-full rounded-xl border border-neutral-200 bg-white p-2 outline-none focus:border-neutral-400 dark:border-neutral-700 dark:bg-neutral-950"
            />
          </div>

          <div>
            <label className="text-sm font-medium">Description</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Optional details"
              rows={4}
              className="mt-1 w-full rounded-xl border border-neutral-200 bg-white p-2 outline-none focus:border-neutral-400 dark:border-neutral-700 dark:bg-neutral-950"
            />
          </div>

          <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
            <div>
              <label className="text-sm font-medium">Priority</label>
              <select
                value={priority}
                onChange={(e) => setPriority(e.target.value as Priority)}
                className="mt-1 w-full rounded-xl border border-neutral-200 bg-white p-2 dark:border-neutral-700 dark:bg-neutral-950"
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
            </div>
            <div>
              <label className="text-sm font-medium">Status</label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value as Status)}
                className="mt-1 w-full rounded-xl border border-neutral-200 bg-white p-2 dark:border-neutral-700 dark:bg-neutral-950"
              >
                <option value="todo">To do</option>
                <option value="inprogress">In progress</option>
                <option value="done">Done</option>
              </select>
            </div>
            <div>
              <label className="text-sm font-medium">Due date</label>
              <input
                type="date"
                value={dueDate ?? ""}
                onChange={(e) => setDueDate(e.target.value)}
                className="mt-1 w-full rounded-xl border border-neutral-200 bg-white p-2 dark:border-neutral-700 dark:bg-neutral-950"
              />
            </div>
            <div>
              <label className="text-sm font-medium">Tags</label>
              <input
                value={tags}
                onChange={(e) => setTags(e.target.value)}
                placeholder="e.g. design, api"
                className="mt-1 w-full rounded-xl border border-neutral-200 bg-white p-2 dark:border-neutral-700 dark:bg-neutral-950"
              />
            </div>
          </div>

          <div className="flex items-center justify-end gap-2 pt-1">
            <Dialog.Close>
              <button
                type="button"
                className="rounded-xl px-3 py-2 hover:bg-neutral-100 dark:hover:bg-neutral-800"
              >
                Cancel
              </button>
            </Dialog.Close>
            <button
              type="submit"
              className="rounded-xl bg-black px-4 py-2 text-white shadow hover:opacity-90 dark:bg-white dark:text-black"
            >
              {isEdit ? "Save" : "Add task"}
            </button>
          </div>
        </form>
      </Dialog.Content>
    </Dialog.Root>
  );
};

export default TaskForm;
