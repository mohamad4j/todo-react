import { z } from "zod";

export const loginSchema = z.object({
    email: z
        .string()
        .trim()
        .min(1, "Please enter a valid email address")
        .email("Email address is not valid"),

    password: z
        .string()
        .min(1, "Enter a valid password")
        .min(6, "Password must be at least 6 characters"),
});

export type LoginInput = z.infer<typeof loginSchema>;

export const categorySchema = z.object({
    name: z
        .string()
        .trim()
        .min(1, "Please enter a name"),

    color: z
        .string()
        .min(1, "Enter select a color"),
});

export const taskSchema = z.object({
    title: z.string().trim().min(1, "Please enter a title"),

    description: z.string().trim().min(1, "Please enter a description"),

    category_id: z
        .string()
        .regex(/^[1-9]\d*$/, "Please select a category")
        .transform(Number)
        .refine(Number.isSafeInteger, "Invalid category ID"),

    status: z.enum(["todo", "doing", "done"]),
    priority: z.enum(["low", "medium", "high"]),
    due_date: z.preprocess(
        (value) => (value === "" || value === null ? null : value),
        z.iso.datetime({ local: true, precision: -1 }).nullable(),
    ),
});

