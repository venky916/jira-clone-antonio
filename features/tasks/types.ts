import { Models } from "node-appwrite";
import { Project } from "../projects/types";
import { Member, MemberRole } from "../members/types";

export enum TaskStatus {
    BACKLOG = "BACKLOG",
    TODO = "TODO",
    IN_PROGRESS = "IN_PROGRESS",
    IN_REVIEW = "IN_REVIEW",
    DONE = "DONE"
}

export type Task = Models.Row & {
    name: string,
    status: TaskStatus,
    assigneeId: string,
    dueDate: string,
    workspaceId: string,
    projectId: string,
    position: number,
    description?: string
}

export type TaskWithProjectAndAssignee = Task & {
    project: Project,
    assignee: Member
}