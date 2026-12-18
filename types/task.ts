import {Category} from "@/types/category";

export interface Task {
    id: number;
    title: string;
    description: string;
    category: Category;
    category_id: number;
    is_completed: boolean;
    priority: string;
    status: string;
    due_date: string | null;
}
export const TASK_STATUS_OPTIONS = [
    { value: 'todo', label: 'To do' },
    { value: 'doing', label: 'Doing' },
    { value: 'done', label: 'Done' },
] as const

export const TASK_PRIORITY_OPTIONS = [
    { value: 'low', label: 'Low' },
    { value: 'medium', label: 'Medium' },
    { value: 'high', label: 'High' },
] as const

export type TaskStatus = (typeof TASK_STATUS_OPTIONS)[number]['value']
