import { useMemo } from "react";
import { useTaskStore } from "../ZustandStore/useTaskStore";
import { RefreshCw, Search } from "lucide-react";
import * as Tooltip from "@radix-ui/react-tooltip";

const TaskFilters = () => {
  const { filters, setFilters, clearCompleted } = useTaskStore();

  const tasks = useTaskStore((s) => s.tasks);
  const tags = useMemo(
    () => Array.from(new Set(tasks.flatMap((t) => t.tags ?? []).sort())),
    [tasks]
  );

  return (
    <div className="mb-4 grid grid-cols-1 items-end gap-3 md:grid-cols-12">
      <div className="md:col-span-4">
        <label className="sr-only">Search</label>
        <div className="flex items-center gap-2 rounded-2xl border border-neutral-200 bg-white px-3 py-2 dark:border-neutral-700 dark:bg-neutral-950">
          <Search className="h-4 w-4 opacity-70" />
          <input
            placeholder="Search tasks..."
            value={filters.query}
            onChange={(e) => setFilters({ query: e.target.value })}
            className="w-full bg-transparent outline-none"
          />
        </div>
      </div>
      <div className="md:col-span-2">
        <label className="text-xs font-medium uppercase tracking-wide opacity-70">
          Status
        </label>
        <select
          value={filters.status}
          onChange={(e) => setFilters({ status: e.target.value as any })}
          className="mt-1 w-full rounded-xl border border-neutral-200 bg-white p-2 dark:border-neutral-700 dark:bg-neutral-950"
        >
          <option value="all">All</option>
          <option value="todo">To do</option>
          <option value="inprogress">In progress</option>
          <option value="done">Done</option>
        </select>
      </div>
      <div className="md:col-span-2">
        <label className="text-xs font-medium uppercase tracking-wide opacity-70">
          Priority
        </label>
        <select
          value={filters.priority}
          onChange={(e) => setFilters({ priority: e.target.value as any })}
          className="mt-1 w-full rounded-xl border border-neutral-200 bg-white p-2 dark:border-neutral-700 dark:bg-neutral-950"
        >
          <option value="all">All</option>
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>
      </div>
      <div className="md:col-span-2">
        <label className="text-xs font-medium uppercase tracking-wide opacity-70">
          Tag
        </label>
        <select
          value={filters.tag}
          onChange={(e) => setFilters({ tag: e.target.value as any })}
          className="mt-1 w-full rounded-xl border border-neutral-200 bg-white p-2 dark:border-neutral-700 dark:bg-neutral-950"
        >
          <option value="all">All</option>
          {tags.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
      </div>
      <div className="md:col-span-2">
        <label className="text-xs font-medium uppercase tracking-wide opacity-70">
          Sort by
        </label>
        <select
          value={filters.sort}
          onChange={(e) => setFilters({ sort: e.target.value as any })}
          className="mt-1 w-full rounded-xl border border-neutral-200 bg-white p-2 dark:border-neutral-700 dark:bg-neutral-950"
        >
          <option value="created">Created</option>
          <option value="due">Due date</option>
          <option value="priority">Priority</option>
        </select>
      </div>
      <div className="flex items-center justify-end gap-2 md:col-span-12">
        <Tooltip.Provider>
          <Tooltip.Root>
            <Tooltip.Trigger asChild>
              <button
                onClick={clearCompleted}
                className="rounded-xl px-3 py-2 text-sm hover:bg-neutral-100 dark:hover:bg-neutral-800"
              >
                <RefreshCw className="mr-1 inline h-4 w-4" /> Clear completed
              </button>
            </Tooltip.Trigger>
            <Tooltip.Portal>
              <Tooltip.Content
                sideOffset={6}
                className="rounded-md bg-black px-2 py-1 text-xs text-white shadow-lg"
              >
                Remove all tasks marked done
                <Tooltip.Arrow className="fill-black" />
              </Tooltip.Content>
            </Tooltip.Portal>
          </Tooltip.Root>
        </Tooltip.Provider>
      </div>
    </div>
  );
};

export default TaskFilters;
