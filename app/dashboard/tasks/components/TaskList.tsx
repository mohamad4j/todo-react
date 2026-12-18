import {Task} from "@/types/task";
import UiCard from "@/components/ui/card/Card";
import { colors } from "@/constants/category";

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
export default function TaskList({ tasks }: { tasks: Task[] }) {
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
                                        <div className={`border-r-2 pr-3 ${borderColor(task)}`}>
                                            <p className="font-bold text-text-main">
                                                {task.title}
                                            </p>
                                            <p className="text-sm text-text-muted">
                                                {task.description}
                                            </p>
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
