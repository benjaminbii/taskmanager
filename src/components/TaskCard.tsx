import * as Checkbox from "@radix-ui/react-checkbox";
import * as DropdownMenu from "@radix-ui/react-dropdown-menu";
import { motion } from "motion/react";
import type { Priority, Status, Task } from "../types/task";
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  Check,
  Flag,
  MoreVertical,
  Pencil,
  Trash2,
} from "lucide-react";
import { useTaskStore } from "../ZustandStore/useTaskStore";
import { formatDate, isOverdue } from "../utils/date";

function classNames(...arr: Array<string | false | null | undefined>) {
  return arr.filter(Boolean).join(" ");
}

const PriorityBadge = ({ p }: { p: Priority }) => {
  const map: Record<Priority, string> = {
    low: "bg-emarald-50 text-emarald-700 border-emarald-200",
    medium: "bg-amber-50 text-amber-700 border-amber-200",
    high: "bg-rose-50 text-rose-700 border-rose-200",
  };
  return (
    <span
      className={classNames(
        "inline-flex items-center gap-1 rounded-2xl border px-2 py-0.5 text-xs",
        map[p]
      )}
    >
      <Flag className="h-3 w-3" />
      {p}
    </span>
  );
};

const StatusBadge = ({ s }: { s: Status }) => {
  const map: Record<Status, string> = {
    todo: "bg-slate-100 text-slate-700",
    inprogress: "bg-blue-100 text-blue-700",
    done: "bg-green-100 text-green-700",
  };
  return (
    <span className={classNames("rounded-2xl py-0.5 px-2 text-xs", map[s])}>
      {s}
    </span>
  );
};

const TaskCard = ({
  task,
  onEdit,
}: {
  task: Task;
  onEdit: (t: Task) => void;
}) => {
  const updateTask = useTaskStore((s) => s.updateTask);
  const removeTask = useTaskStore((s) => s.removeTask);
  const moveStatus = useTaskStore((s) => s.moveStatus);
  const overdue = isOverdue(task.dueDate, task.status === "done");

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
    >
      <div className="group relative rounded-2xl border border-neutral-200 bg-white p-3 shadow-sm transition-all dark:border-neutral-800 dark:bg-neutral-950">
        <div className="flex items-start gap-3">
          <Checkbox.Root
            checked={task.status === "done"}
            onCheckedChange={(checked) =>
              updateTask(task.id, {
                status: checked ? "done" : "todo",
                completedAt: checked ? new Date().toISOString() : undefined,
              })
            }
            className={classNames(
              "mt-0.5 grid h-5 w-5 place-items-center rounded-md border",
              task.status === "done"
                ? "bg-green-600 text-white border-green-600"
                : "border-neutral-300"
            )}
            aria-label="Mark complete"
          >
            <Checkbox.Indicator>
              <Check className="h-3.5 w-3.5" />
            </Checkbox.Indicator>
          </Checkbox.Root>

          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <h3
                className={classNames(
                  "text-sm font-semibold",
                  task.status === "done" && "line-through opacity-60"
                )}
              >
                {task.title}
              </h3>
              <PriorityBadge p={task.priority} />
              <StatusBadge s={task.status} />
            </div>
            {task.description && (
              <p className="mt-1 line-clamp-2 text-sm text-neutral-600 dark:text-neutral-300">
                {task.description}
              </p>
            )}

            <div className="mt-2 flex flex-wrap items-center gap-2 text-xs text-neutral-600 dark:text-neutral-400">
              <span
                className={classNames(
                  "inline-flex items-center gap-1 rounded-xl border px-2 py-0.5",
                  overdue &&
                    "border-rose-300 bg-rose-50 text-rose-700 dark:border-rose-700 dark:bg-rose-950/40 dark:text-rose-300"
                )}
              >
                <CalendarDays className="h-3.5 w-3.5" />{" "}
                {task.dueDate ? formatDate(task.dueDate) : "No due date"}
              </span>
              {(task.tags ?? []).map((t) => (
                <span
                  key={t}
                  className="inline-flex items-center rounded-2xl px-2 py-0.5 text-xs bg-gray-100 dark:bg-gray-800 shadow-sm"
                >
                  #{t}
                </span>
              ))}
            </div>
          </div>

          <DropdownMenu.Root>
            <DropdownMenu.Trigger asChild>
              <button className="rounded-xl p-2 opacity-70 hover:bg-neutral-100 hover:opacity-100 dark:hover:bg-neutral-800">
                <MoreVertical className="h-4 w-4" />
              </button>
            </DropdownMenu.Trigger>
            <DropdownMenu.Portal>
              <DropdownMenu.Content className="z-50 min-w-[180px] rounded-xl border border-neutral-200 bg-white p-1 text-sm shadow-lg dark:border-neutral-700 dark:bg-neutral-900">
                <DropdownMenu.Item
                  onSelect={() => onEdit(task)}
                  className="cursor-pointer rounded-lg px-3 py-2 hover:bg-neutral-100 dark:hover:bg-neutral-800"
                >
                  <Pencil className="mr-2 inline h-4 w-4" /> Edit
                </DropdownMenu.Item>
                <DropdownMenu.Separator className="my-1 h-px bg-neutral-200 dark:bg-neutral-700" />
                <DropdownMenu.Item
                  onSelect={() => moveStatus(task.id, "todo")}
                  className="cursor-pointer rounded-lg px-3 py-2 hover:bg-neutral-100 dark:hover:bg-neutral-800"
                >
                  <ArrowLeft className="mr-2 inline h-4 w-4" /> Move to To do
                </DropdownMenu.Item>
                <DropdownMenu.Item
                  onSelect={() => moveStatus(task.id, "inprogress")}
                  className="cursor-pointer rounded-lg px-3 py-2 hover:bg-neutral-100 dark:hover:bg-neutral-800"
                >
                  <ArrowRight className="mr-2 inline h-4 w-4" /> Move to In
                  progress
                </DropdownMenu.Item>
                <DropdownMenu.Item
                  onSelect={() => moveStatus(task.id, "done")}
                  className="cursor-pointer rounded-lg px-3 py-2 hover:bg-neutral-100 dark:hover:bg-neutral-800"
                >
                  <Check className="mr-2 inline h-4 w-4" /> Move to Done
                </DropdownMenu.Item>
                <DropdownMenu.Separator className="my-1 h-px bg-neutral-200 dark:bg-neutral-700" />
                <DropdownMenu.Item
                  onSelect={() => removeTask(task.id)}
                  className="cursor-pointer rounded-lg px-3 py-2 text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40"
                >
                  <Trash2 className="mr-2 inline h-4 w-4" /> Delete
                </DropdownMenu.Item>
              </DropdownMenu.Content>
            </DropdownMenu.Portal>
          </DropdownMenu.Root>
        </div>
      </div>
    </motion.div>
  );
};

export default TaskCard;
