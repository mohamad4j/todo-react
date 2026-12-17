export interface Task {
    id: number;
    title: string;
    description: string;
    category_id: number;
    is_completed: boolean;
    priority: number;
    status: string;
    due_date: string;
}
export const TASK_STATUS_OPTIONS = [
    { value: 'todo', label: 'To do' },
    { value: 'doing', label: 'Doing' },
    { value: 'done', label: 'Done' },
] as const

export type TaskStatus = (typeof TASK_STATUS_OPTIONS)[number]['value']
