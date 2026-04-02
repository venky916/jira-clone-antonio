import { z } from "zod";
import { TaskStatus } from "./types";

export const createTaskSchema = z.object({
    name: z.string().trim().min(1, "Task name is Required"),
    status: z.enum(TaskStatus, { message: "Status is required" }),
    workspaceId: z.string().trim().min(1, "Workspace is Required"),
    projectId: z.string().trim().min(1, "Project is Required"),
    dueDate: z.coerce.date(),
    assigneeId: z.string().trim().min(1, "Assignee is Required"),
    description: z.string().optional()
})

// ✅ separate schema for edit — no workspaceId needed
export const updateTaskSchema = createTaskSchema.omit({
    workspaceId: true,
    description: true
})