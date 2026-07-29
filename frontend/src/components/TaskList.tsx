import { useQuery } from "@tanstack/react-query";
import type { Task, TaskStatus } from "@/types/Task";
import TaskCard from "@/components/TaskCard";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { TaskEditForm } from "./TaskEditForm";
import { LoaderIcon } from "lucide-react";

function TaskList() {
  const statusList: TaskStatusFilter[] = ["Semua", "Todo", "In Progress", "Done"];
  const [activeStatus, setActiveStatus] = useState<TaskStatusFilter>("Semua");
  const [editingTask, setEditingTask] = useState<Task | null>(null);

  const { data, isPending, error } = useQuery({
    queryKey: ["tasks-list"],
    queryFn: getTasks
  });

  const changeActiveStatus = (status: TaskStatusFilter) => {
    setActiveStatus(status);
  };

  // Render: Loading
  if (isPending)
    return (
      <div className="h-40 flex justify-center items-center">
        <LoaderIcon className="animate-spin" />
      </div>
    );

  // Render: Error
  if (error)
    return (
      <div className="h-40 flex justify-center items-center">
        <p>Failed to retrieve Tasks.</p>
      </div>
    );

  let tasks = data ?? [];

  // Filter by status
  tasks = filterTasksByActiveStatus(tasks, activeStatus);

  // Sort by time
  tasks = sortTasksByCreated(tasks);

  // Render: Task List
  return (
    <div className="h-full flex flex-col">
      {/* Task status filter */}
      <div className="grid grid-cols-2 gap-2">
        {statusList.map((statusItem, idx) => {
          return (
            <Button
              key={idx}
              onClick={() => changeActiveStatus(statusItem)}
              className={
                activeStatus === statusItem
                  ? ""
                  : "border-2 border-accent bg-transparent text-foreground"
              }
            >
              {statusItem}
              <span className="text-muted-foreground">{countTasksByStatus(data, statusItem)}</span>
            </Button>
          );
        })}
      </div>

      <div className="py-4"></div>

      {/* Task List */}
      {tasks.length === 0 ? (
        // Render: empty
        <div className="h-40 flex justify-center items-center">
          <p>There is no task yet</p>
        </div>
      ) : (
        <div className="flex min-h-0 flex-1 flex-col gap-6 overflow-y-auto">
          {tasks.map((task) => (
            <TaskCard key={task.id} task={task} className="shrink-0" onEdit={setEditingTask} />
          ))}
        </div>
      )}

      <TaskEditForm
        task={editingTask}
        open={editingTask !== null}
        onOpenChange={(open) => {
          if (!open) setEditingTask(null);
        }}
      />
    </div>
  );
}

type TaskStatusFilter = TaskStatus | "Semua";

async function getTasks(): Promise<Task[]> {
  const API_URL = import.meta.env.VITE_API_URL;

  const response = await fetch(API_URL + "/tasks");

  if (!response.ok) {
    throw new Error("Failed to fetch tasks");
  }

  const data: Task[] = await response.json();

  return data;
}

function filterTasksByActiveStatus(tasks: Task[], activeStatus: TaskStatusFilter): Task[] {
  if (activeStatus === "Semua") {
    return tasks;
  }

  return tasks.filter((task) => task.status === activeStatus);
}

function sortTasksByCreated(tasks?: Task[]): Task[] {
  return [...(tasks ?? [])].sort(
    (a, b) => new Date(a.created_at).getTime() - new Date(b.created_at).getTime()
  );
}

function countTasksByStatus(tasks: Task[] | undefined, status: TaskStatusFilter): number {
  if (status === "Semua") {
    return tasks?.length ?? 0;
  }

  return (tasks ?? []).filter((task) => task.status === status).length;
}

export default TaskList;
