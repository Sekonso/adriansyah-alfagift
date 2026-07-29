export interface Task {
  id: number;
  title: string;
  description: string;
  status: "Todo" | "In Progress" | "Done";
  created_at: string;
  updated_at: string;
}

export type TaskStatus = "Todo" | "In Progress" | "Done";

export interface TaskStats {
  total: number;
  todo: number;
  in_progress: number;
  done: number;
}
