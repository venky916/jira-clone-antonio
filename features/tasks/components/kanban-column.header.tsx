"use client";
import React from "react";
import {
  CircleCheckIcon,
  CircleDashedIcon,
  CircleDotDashedIcon,
  CircleDotIcon,
  CircleIcon,
  PlusIcon,
} from "lucide-react";
import { TaskStatus } from "../types";
import { snakeCasteToTitleCase } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { useCreateTaskModal } from "../hooks/use-create-task-modal";

interface KanbanColumnHeaderProps {
  board: TaskStatus;
  taskCount: number;
}

const statusIconMap: Record<TaskStatus, React.ReactNode> = {
  [TaskStatus.BACKLOG]: (
    <CircleDashedIcon className="text-pink-400 size-[18px]" />
  ),
  [TaskStatus.TODO]: <CircleIcon className="text-red-400 size-[18px]" />,
  [TaskStatus.IN_PROGRESS]: (
    <CircleDotDashedIcon className="text-yellow-400 size-[18px]" />
  ),
  [TaskStatus.IN_REVIEW]: (
    <CircleDotIcon className="text-blue-400 size-[18px]" />
  ),
  [TaskStatus.DONE]: (
    <CircleCheckIcon className="text-emerald-400 size-[18px]" />
  ),
};

export function KanbanColumnHeader({
  board,
  taskCount,
}: KanbanColumnHeaderProps) {
  const { open } = useCreateTaskModal();
  const icon = statusIconMap[board];
  return (
    <div className="px-2 py-1.5 flex items-center justify-between">
      <div className="flex items-center gap-x-2">
        {icon}
        <h2 className="text-sm font-medium">{snakeCasteToTitleCase(board)}</h2>
        <div className="size-5 flex items-center justify-center rounded-md text-xs bg-neutral-200 text-neutral-700 font-medium">
          {taskCount}
        </div>
      </div>
      <Button onClick={open} variant={"ghost"} size={"sm"} className="size-5">
        <PlusIcon className="size-4 text-neutral-500" />
      </Button>
    </div>
  );
}
