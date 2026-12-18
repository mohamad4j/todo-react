'use client'
import UiCard from "@/components/ui/card/Card";
import { colors } from "@/constants/category";
import TaskFormDialog from "@/app/dashboard/tasks/components/TaskFormDialog";
import {Edit, Trash} from "lucide-react";
import {Category} from "@/types/category";
import TaskDeleteDialog from "@/app/dashboard/tasks/components/TaskDeleteDialog";
import { useDraggable, useDroppable } from "@dnd-kit/core";
import { CSS } from "@dnd-kit/utilities";
import type { ReactNode } from "react";
import type { Task, TaskStatus } from "@/types/task";
import { DndContext, type DragEndEvent } from "@dnd-kit/core";
import { useOptimistic, useTransition } from "react";
import { toast } from "sonner";
import { taskUpdateStatus } from "@/app/actions/task-actions";
import { TASK_STATUS_OPTIONS } from "@/types/task";
const columns = [
    { status: "todo", title: "To do" },
    { status: "doing", title: "Doing" },
    { status: "done", title: "Done" },
] as const;
function TaskColumn({
                        status,
                        children,
                    }: {
    status: TaskStatus;
    children: ReactNode;
}) {
    const { setNodeRef, isOver } = useDroppable({ id: status });

    return (
        <section
            ref={setNodeRef}
            className={`min-h-40 min-w-0 rounded-lg p-3 ${
                isOver ? "bg-sky-100 dark:bg-sky-950" : ""
            }`}
        >
            {children}
        </section>
    );
}

function DraggableTask({
                           task,
                           children,
                       }: {
    task: Task;
    children: ReactNode;
}) {
    const { setNodeRef, attributes, listeners, transform, isDragging } =
        useDraggable({ id: task.id });

    return (
        <div
            ref={setNodeRef}
            className={isDragging ? "relative z-10" : undefined}
            style={{ transform: CSS.Translate.toString(transform) }}
        >
            <button
                type="button"
                {...attributes}
                {...listeners}
                aria-label={`Move ${task.title}`}
                className="touch-none cursor-grab rounded px-2 py-1 active:cursor-grabbing"
            >
                <span aria-hidden="true">⠿</span>
            </button>
            {children}
        </div>
    );
}



function borderColor (task: Task): string {
    const c = colors.find( color => {
        return color.color === task.category?.color;
    })
    return c?.borderColor || "#000";
}
export default function TaskList({ tasks, categories }: { tasks: Task[], categories: Category[] }) {
    const [boardTasks, moveOptimistically] = useOptimistic(
        tasks,
        (current, move: { id: number; status: TaskStatus }) =>
            current.map((task) =>
                task.id === move.id ? { ...task, status: move.status } : task,
            ),
    );

    const [isPending, startTransition] = useTransition();

    function handleDragEnd({ active, over }: DragEndEvent) {
        if (!over || isPending) return;

        const task = boardTasks.find((item) => item.id === active.id);
        const destination = TASK_STATUS_OPTIONS.find(
            (option) => option.value === over.id,
        );

        if (!task || !destination || task.status === destination.value) return;

        startTransition(async () => {
            moveOptimistically({ id: task.id, status: destination.value });

            try {
                const result = await taskUpdateStatus(task.id, destination.value);
                if (!result.ok) toast.error(result.message);
            } catch {
                toast.error("Could not move the task. Try again.");
            }
        });
    }
    return (
        <DndContext onDragEnd={handleDragEnd}  id="dashboard-task-board">
            <div className="grid grid-cols-1 items-start gap-4 md:grid-cols-3">
            {columns.map(({ status, title }) => {
                const columnTasks = boardTasks.filter((task) => task.status === status);
                return (
                  <TaskColumn status={status} key={status}>
                      <section key={status} className="min-w-0">
                          <h2 className="mb-3 font-bold text-status-info text-center">
                              {title}{" "}
                              <span className="text-sm font-normal text-text-muted">
                                ({columnTasks.length})
                            </span>
                          </h2>

                          <div className="space-y-3">
                              {columnTasks.length === 0 ? (
                                  <p className="text-sm text-text-muted text-center">No tasks yet.</p>
                              ) : (
                                  columnTasks.map((task) => (
                                    <DraggableTask task={task} key={task.id}>
                                        <UiCard key={task.id}>
                                            <div className={`border-l-4 pl-3 ${borderColor(task)}`}>
                                                <div>
                                                    <p className="font-bold text-text-main">
                                                        {task.title}
                                                    </p>
                                                    <p className="text-sm text-text-muted">
                                                        {task.description}
                                                    </p>
                                                </div>
                                                <div className="mt-4 flex justify-end gap-2">
                                                    <TaskFormDialog
                                                        trigger={
                                                            <Edit className="size-6 cursor-pointer hover:text-status-info" />
                                                        }
                                                        categories={categories ?? []}
                                                        task={task}
                                                    />
                                                    <TaskDeleteDialog
                                                        taskId={task.id}
                                                        taskName={task.title}
                                                        trigger={
                                                            <button
                                                                type="button"
                                                                aria-label={`Delete task`}
                                                            >
                                                                <Trash className="size-6 cursor-pointer hover:text-accent" aria-hidden="true" />
                                                            </button>
                                                        } />
                                                </div>
                                            </div>

                                        </UiCard>
                                    </DraggableTask>
                                  ))
                              )}
                          </div>
                      </section>
                  </TaskColumn>
                );
            })}
        </div>
        </DndContext>
    );

}
