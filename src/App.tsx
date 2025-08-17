import { useState } from "react";
import TaskForm from "./components/TaskForm";
import { Plus } from "lucide-react";
import TaskFilters from "./components/TaskFilters";
import TaskBoard from "./components/TaskBoard";
import type { Task } from "./types/task";

const App = () => {
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editTask, setEditTask] = useState<Task | undefined>();
  return (
    <div className="min-h-screen bg-gray-50 text-gray-800 p-6">
      <header className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Tasks</h1>
          <p className="text-sm text-neutral-600 dark:text-neutral-300">
            Tailwind + Zustand + Radix UI + React + TypeScript
          </p>
        </div>
        <button
          onClick={() => {
            setEditTask(undefined);
            setDialogOpen(true);
          }}
          className="inline-flex items-center gap-2 rounded-2xl bg-black px-4 py-2 text-sm font-medium text-white shadow hover:opacity-90 dark:bg-white dark:text-black"
        >
          <Plus className="h-4 w-4" /> New task
        </button>
      </header>
      <TaskFilters />
      <TaskBoard
        onEdit={(t) => {
          setEditTask(t);
          setDialogOpen(true);
        }}
      />
      {dialogOpen && (
        <TaskForm
          open={dialogOpen}
          onOpenChange={setDialogOpen}
          initial={editTask}
        />
      )}
      <footer className="mt-8 text-center text-xs text-neutral-500">
        <p>
          State is stored locally with Zustand persist. Replace with your API as
          needed.
        </p>
      </footer>
    </div>
  );
};

export default App;
