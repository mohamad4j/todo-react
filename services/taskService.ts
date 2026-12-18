import {apiFetch} from "@/utils/api";
import {ENDPOINTS} from "@/constants/endpoints";
import {Task} from "@/types/task";
type TaskCredentials = Pick<Task, "title"| "description" | "category_id"| "status" | "priority" | "due_date">
export const taskService = {
    async getAll() {
      return apiFetch<Task[]>(ENDPOINTS.TASK.ALL, {
          method: "GET",
      });
    },
    async add(credentials: TaskCredentials) {
        console.log(credentials)
        return apiFetch<{ data: any; message?: string }>(ENDPOINTS.TASK.CREATE, {
            method: "POST",
            body: JSON.stringify(credentials),
        })
    },
    async update(credentials: TaskCredentials, id: number) {
        return apiFetch<{ data: any; message?: string }>(ENDPOINTS.TASK.UPDATE(id), {
            method: "POST",
            body: JSON.stringify(credentials),
        })
    },
}
