import TaskList from "./components/TaskList";
import { TaskCreateForm } from "./components/TaskCreateForm";
import { Toaster } from "@/components/ui/toast";
import TasksStatsCard from "./components/TasksStatsCard";

function App() {
  return (
    <div className="grid h-dvh grid-rows-[auto_1fr_auto] bg-base-100">
      <Toaster />

      <header>
        <div className="mx-auto max-w-xl border-b-2 border-black px-4 py-4">
          <h1 className="text-center text-xl font-bold uppercase">Task Tracker</h1>
        </div>
      </header>

      <main className="min-h-0">
        <div className="mx-auto flex h-full max-w-xl flex-col px-4 py-4">
          <TasksStatsCard />
          <div className="py-2"></div>
          <div className="min-h-0 flex-1">
            <TaskList />
          </div>
        </div>
      </main>

      <div>
        <div className="mx-auto max-w-xl px-4 py-4">
          <TaskCreateForm />
        </div>
      </div>
    </div>
  );
}

export default App;
