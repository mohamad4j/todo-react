import {apiFetch} from "@/utils/api";
import {ENDPOINTS} from "@/constants/endpoints";
import {Task, TaskStatus} from "@/types/task";
type TaskCredentials = Pick<Task, "title"| "description" | "category_id"| "status" | "priority" | "due_date">
export const taskService = {
    async getAll() {
      return apiFetch<Task[]>(ENDPOINTS.TASK.ALL, {
          method: "GET",
      });
    },
    async add(credentials: TaskCredentials) {
        return apiFetch<{ data: any; message?: string }>(ENDPOINTS.TASK.CREATE, {
            method: "POST",
            body: JSON.stringify(credentials),
        })
    },
    async update(credentials: TaskCredentials, id: number) {
        return apiFetch<{ data: any; message?: string }>(ENDPOINTS.TASK.UPDATE(id), {
            method: "PUT",
            body: JSON.stringify(credentials),
        })
    },
    async updateStatus(id: number, status: TaskStatus) {
        return apiFetch<Task>(ENDPOINTS.TASK.UPDATE_STATUS(id), {
            method: "PATCH",
            body: JSON.stringify({ status }),
        });
    },
    async remove(id: number) {
        return apiFetch<{ success: string, message: string}>(ENDPOINTS.TASK.DELETE(id), {
            method: "DELETE",
        })
    },
}
