export type Priority = "low" | "medium" | "high";
export type Status = "todo" | "inprogress" | "done";

export interface Task {
  id: string;
  title: string;
  description?: string;
  priority: Priority;
  status: Status;
  dueDate?: string;
  tags?: string[];
  createdAt: string;
  completedAt?: string;
}

export interface Filters {
  query: string;
  status: Status | "all";
  priority: Priority | "all";
  tag: string | "all";
  sort: "created" | "due" | "priority";
}
