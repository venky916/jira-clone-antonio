import { Card, CardContent } from "@/components/ui/card";
import { useGetMembers } from "@/features/members/api/use-get-members";
import { useGetProjects } from "@/features/projects/api/use-get-projects";
import { useWorkspaceId } from "@/features/workspaces/hooks/use-workspace-id";
import { Loader } from "lucide-react";
import React from "react";
import { CreateTaskForm } from "./create-task-form";
import { useGetTask } from "../api/use-get-task";
import { EditTaskForm } from "./edit-task-form";
import { Task } from "../types";
interface EditTaskFormWrapperProps {
  onCancel: () => void;
  id: string;
}

export function EditTaskFormWrapper({
  onCancel,
  id,
}: EditTaskFormWrapperProps) {
  const workspaceId = useWorkspaceId();

  const { data: projects, isLoading: isLoadingProjects } = useGetProjects({
    workspaceId,
  });
  const { data: members, isLoading: isLoadingMembers } = useGetMembers({
    workspaceId,
  });

  const { data: initialValues, isLoading: isLoadingTask } = useGetTask({
    taskId: id,
  });

  const projectOptions = projects?.rows?.map((project) => ({
    id: project.$id,
    label: project.name,
    imageUrl: project.imageUrl,
  }));

  const memberOptions = members?.rows?.map((member) => ({
    label: member.name,
    $id: member.$id,
  }));

  const isLoading = isLoadingProjects || isLoadingMembers || isLoadingTask;
  if (isLoading) {
    <Card className="w-full h-[714px] border-none shadow-none">
      <CardContent className="flex items-center justify-center h-full">
        <Loader className="size-5 animate-spin text-muted-foreground" />
      </CardContent>
    </Card>;
  }

  if (!initialValues) {
    return null;
  }

  return (
    <div>
      <EditTaskForm
        onCancel={onCancel}
        projectOptions={projectOptions ?? []}
        memberOptions={memberOptions ?? []}
        initialValues={initialValues as unknown as Task}
      />
    </div>
  );
}
