import type { TaskStats } from "@/types/Task";
import { useQuery } from "@tanstack/react-query";
import { useEffect } from "react";
import { toast } from "@/components/ui/toast";
import { Card, CardContent } from "./ui/card";
import { Circle, CircleCheckBig, LoaderCircle, RotateCwFadingClock } from "lucide-react";

export default function TasksStatsCard() {
  const { data, error } = useQuery({
    queryKey: ["tasks-stats"],
    queryFn: getTasksStats
  });

  useEffect(() => {
    if (error) {
      toast.add({
        type: "error",
        description: "Failed to load task stats."
      });
    }
  }, [error]);

  return (
    <Card className="bg-primary text-primary-foreground">
      <CardContent className="flex flex-col sm:flex-row gap-6 justify-between font-bold">
        <div className="flex flex-row items-baseline gap-2">
          <span>Total</span>
          <span className="text-2xl">{data?.total ?? 0}</span>
        </div>

        <div className="flex flex-row items-baseline gap-6">
          {/* Todo */}
          <div className="flex items-baseline gap-2">
            <div className="flex items-center gap-1">
              <Circle className="size-4 text-yellow-500" />
              <span>Todo</span>
            </div>
            <span className="text-2xl font-semibold leading-none">{data?.todo ?? 0}</span>
          </div>

          {/* In Progress */}
          <div className="flex items-baseline gap-2">
            <span className="flex items-center gap-1">
              <LoaderCircle className="size-4 text-blue-500" />
              In Progress
            </span>
            <span className="text-2xl font-semibold">{data?.in_progress ?? 0}</span>
          </div>

          {/* Done */}
          <div className="flex items-baseline gap-2">
            <span className="flex items-center gap-1">
              <CircleCheckBig className="size-4 text-green-500" />
              Done
            </span>
            <span className="text-2xl font-semibold">{data?.done ?? 0}</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

async function getTasksStats(): Promise<TaskStats> {
  const API_URL = import.meta.env.VITE_API_URL;

  const response = await fetch(API_URL + "/tasks/stats");

  if (!response.ok) {
    throw new Error("Failed to fetch tasks stats");
  }

  const data: TaskStats = await response.json();

  return data;
}
