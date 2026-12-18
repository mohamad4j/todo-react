import { Suspense } from "react";
import { Plus } from "lucide-react";

import Button from "@/components/ui/button/Button";
import { categoryService } from "@/services/categoryService";
import { taskService } from "@/services/taskService";
import TaskFormDialog from "./components/TaskFormDialog";
import TaskList from "./components/TaskList";

export default function TaskPage() {
    return (
        <main>
            <Suspense fallback={<p className="mt-2">Loading tasks…</p>}>
                <TaskPageContent />
            </Suspense>
        </main>
    );
}

async function TaskPageContent() {
    const [{ data: categories }, { data: tasks }] = await Promise.all([
        categoryService.getAll(),
        taskService.getAll(),
    ]);

    return (
        <>
            <div className="flex items-center justify-between">
                <h1 className="text-2xl font-bold">Tasks</h1>

                <TaskFormDialog
                    trigger={
                        <Button leftIcon={<Plus className="size-4" />}>
                            Add new task
                        </Button>
                    }
                    categories={categories ?? []}
                    task={null}
                />
            </div>

            <div className="mt-8">
                <TaskList tasks={tasks ?? []} categories={categories ?? []}/>
            </div>
        </>
    );
}
