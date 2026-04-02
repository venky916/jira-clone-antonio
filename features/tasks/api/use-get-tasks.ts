import { useQuery } from "@tanstack/react-query";
import { client } from "@/lib/rpc";
import { TaskStatus } from "../types";

interface useGetTasksProps {
    workspaceId: string,
    projectId?: string | null,
    assigneeId?: string | null,
    status?: string,
    dueDate?: string | null,
    search?: string | null
}

export const useGetTasks = ({
    workspaceId,
    projectId,
    status,
    assigneeId,
    dueDate,
    search
}: useGetTasksProps) => {
    const query = useQuery({
        queryKey: ["tasks", workspaceId,
            projectId,
            status,
            assigneeId,
            search,
            dueDate
        ],
        queryFn: async () => {
            const response = await client.api.tasks["$get"]({
                query: {
                    workspaceId,
                    projectId: projectId ?? undefined,
                    assigneeId: assigneeId ?? undefined,
                    search: search ?? undefined,
                    dueDate: dueDate ?? undefined,
                    status: status as TaskStatus ?? undefined,
                }
            });
            if (!response.ok) {
                throw new Error("Failed to fetch tasks")
            }
            const {data} = await response.json()
            return data
        }
    })

    return query
}