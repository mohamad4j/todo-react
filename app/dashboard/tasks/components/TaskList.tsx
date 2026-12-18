import {Task} from "@/types/task";
import UiCard from "@/components/ui/card/Card";
import { colors } from "@/constants/category";
import TaskFormDialog from "@/app/dashboard/tasks/components/TaskFormDialog";
import {Edit, Trash} from "lucide-react";
import {Category} from "@/types/category";
import TaskDeleteDialog from "@/app/dashboard/tasks/components/TaskDeleteDialog";

const columns = [
    { status: "todo", title: "To do" },
    { status: "doing", title: "Doing" },
    { status: "done", title: "Done" },
] as const;

function borderColor (task: Task): string {
    const c = colors.find( color => {
        return color.color === task.category?.color;
    })
    return c?.borderColor || "#000";
}
export default function TaskList({ tasks, categories }: { tasks: Task[], categories: Category[] }) {
    return (
        <div className="grid grid-cols-1 items-start gap-4 md:grid-cols-3">
            {columns.map(({ status, title }) => {
                const columnTasks = tasks.filter((task) => task.status === status);
                return (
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
                                ))
                            )}
                        </div>
                    </section>
                );
            })}
        </div>
    );

}
