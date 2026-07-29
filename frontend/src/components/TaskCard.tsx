import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle
} from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { ChevronDown, SquarePen, Trash } from "lucide-react";
import type { Task, TaskStatus } from "@/types/Task";
import { toast } from "@/components/ui/toast";
import { useQueryClient } from "@tanstack/react-query";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTrigger
} from "./ui/dialog";

function TaskCard({
  task,
  className,
  onEdit
}: {
  task: Task;
  className?: string;
  onEdit: (task: Task) => void;
}) {
  const statusOptions: TaskStatus[] = ["Todo", "In Progress", "Done"];
  const queryClient = useQueryClient();

  const deleteHandler = () => {
    const id = task.id;
    const API_URL = import.meta.env.VITE_API_URL;

    toast.promise(
      (async () => {
        const res = await fetch(`${API_URL}/tasks/${id}`, { method: "DELETE" });

        if (!res.ok) {
          throw new Error(`Request failed: ${res.status}`);
        }
      })(),
      {
        loading: "Deleting task…",
        success: () => {
          queryClient.invalidateQueries({ queryKey: ["tasks-list"] });
          queryClient.invalidateQueries({ queryKey: ["tasks-stats"] });
          return "Task successfully deleted.";
        },
        error: "Failed to delete task."
      }
    );
  };

  const handleStatusUpdate = (status: TaskStatus) => {
    const id = task.id;
    const API_URL = import.meta.env.VITE_API_URL;

    toast.promise(
      (async () => {
        const res = await fetch(`${API_URL}/tasks/${id}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ status })
        });

        if (!res.ok) {
          throw new Error(`Request failed: ${res.status}`);
        }
      })(),
      {
        loading: "Updating status…",
        success: () => {
          queryClient.invalidateQueries({ queryKey: ["tasks-list"] });
          queryClient.invalidateQueries({ queryKey: ["tasks-stats"] });
          return "Status successfully updated.";
        },
        error: "Failed to update status."
      }
    );
  };

  return (
    <Card className={`border border-border shadow-sm ${className}`}>
      <CardHeader>
        <CardTitle>{task.title}</CardTitle>
        <CardDescription className="text-sm">{formatTaskDate(task.created_at)}</CardDescription>
      </CardHeader>

      <CardContent>
        <p>{task.description}</p>
      </CardContent>

      <CardFooter className="justify-between items-center gap-4">
        <div className="flex flex-row gap-2">
          {/* Delete confirmation dialogue */}
          <Dialog>
            <DialogTrigger
              render={
                <Button className="bg-destructive text-white">
                  <Trash />
                  Delete
                </Button>
              }
            />
            <DialogContent>
              <DialogHeader></DialogHeader>
              <p>Are you sure to delete this task?</p>
              <DialogFooter>
                <DialogClose render={<Button variant="outline">Cancel</Button>} />
                <DialogClose
                  render={
                    <Button className="bg-destructive text-white" onClick={deleteHandler}>
                      Confirm
                    </Button>
                  }
                />
              </DialogFooter>
            </DialogContent>
          </Dialog>

          {/* Edit button */}
          <Button onClick={() => onEdit(task)}>
            <SquarePen />
            Edit
          </Button>
        </div>

        {/* Status dropdown */}
        <DropdownMenu>
          <DropdownMenuTrigger
            render={
              <Button variant="outline" className={getStatusClass(task.status)}>
                {task.status}
                <ChevronDown size={20} />
              </Button>
            }
          />
          <DropdownMenuContent>
            {statusOptions.map((status) => (
              <DropdownMenuItem key={status} onClick={() => handleStatusUpdate(status)}>
                {status}
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
      </CardFooter>
    </Card>
  );
}

function formatTaskDate(createdAt: string): string {
  const date = new Date(createdAt);

  const formattedDate = new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric"
  }).format(date);

  return `${formattedDate} - ${getRelativeTime(createdAt)}`;
}

function getRelativeTime(createdAt: string | Date): string {
  console.log("created", createdAt);
  const date = new Date(createdAt);
  const diff = Date.now() - date.getTime();

  const minute = 60_000;
  const hour = 60 * minute;
  const day = 24 * hour;
  const week = 7 * day;
  const month = 30 * day;
  const year = 365 * day;

  if (diff < minute) return "Just now";
  if (diff < hour) return `${Math.floor(diff / minute)} minute(s) ago`;
  if (diff < day) return `${Math.floor(diff / hour)} hour(s) ago`;
  if (diff < week) return `${Math.floor(diff / day)} day(s) ago`;
  if (diff < month) return `${Math.floor(diff / week)} week(s) ago`;
  if (diff < year) return `${Math.floor(diff / month)} month(s) ago`;

  return `${Math.floor(diff / year)} year(s) ago`;
}

function getStatusClass(status: TaskStatus) {
  switch (status) {
    case "Todo":
      return "bg-yellow-50 text-yellow-700 border-yellow-200";
    case "In Progress":
      return "bg-blue-50 text-blue-700 border-blue-200";
    case "Done":
      return "bg-green-50 text-green-700 border-green-200";
  }
}

export default TaskCard;
