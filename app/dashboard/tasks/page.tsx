import TaskForm from "@/app/dashboard/tasks/components/TaskForm";
import {categoryService} from "@/services/categoryService";

export default async function TaskPage() {
    const { data } = await categoryService.getAll()

    return (
        <><h1 className="text-2xl font-bold">Tasks</h1>
            <div>
                <TaskForm categories={data ?? []}/>
            </div>
        </>
    )
}
