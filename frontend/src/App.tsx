import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import TaskCard from "@/components/TaskCard";

function App() {
  return (
    <div className="grid h-dvh grid-rows-[auto_1fr_auto] bg-base-100">
      <header>
        <div className="mx-auto max-w-xl border-b-2 border-black px-4 py-4">
          <h1 className="text-center text-xl font-bold uppercase">Task Tracker</h1>
        </div>
      </header>

      <main className="min-h-0">
        <div className="mx-auto h-full max-w-xl overflow-y-auto px-4 py-4">
          <TaskCard></TaskCard>
        </div>
      </main>

      <div>
        <div className="mx-auto max-w-xl px-4 py-4">
          <Button className="w-full py-4">
            <Plus className="size-5" />
            Create new task
          </Button>
        </div>
      </div>
    </div>
  );
}

export default App;
