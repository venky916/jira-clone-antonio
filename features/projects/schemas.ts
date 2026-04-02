import { z } from "zod"

export const createProjectSchema = z.object({
    name: z.string().trim().min(1, "Project name is Required"),
    image: z.union([
        z.instanceof(File),
        z.string().transform((value) => value === "" ? undefined : value)
    ]).optional(),
    workspaceId: z.string()
})

// 👇 this is what your form actually handles
export const createProjectFormSchema = createProjectSchema.omit({ workspaceId: true });

export const updateProjectSchema = z.object({
    name: z.string().trim().min(1, "minimum 1 character required").optional(),
    image: z.union([
        z.instanceof(File),
        z.string().transform((value) => value === "" ? undefined : value)
    ]).optional()
})