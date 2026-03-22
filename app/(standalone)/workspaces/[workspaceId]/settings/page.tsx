import { getCurrent } from "@/features/auth/queries";
import { getWorkspace } from "@/features/workspaces/queries";
import { EditWorkspaceForm } from "@/features/workspaces/components/edit-workspace-form";
import { redirect } from "next/navigation";

import React from "react";

interface WorkspaceIdSettingsPageProps {
  params: Promise<{ workspaceId: string }>;
}

const WorkspaceIdSettingsPage = async ({
  params,
}: WorkspaceIdSettingsPageProps) => {
  const { workspaceId } = await params;
  const user = await getCurrent();
  if (!user) redirect("/sign-in");
  const initialValues = await getWorkspace({ workspaceId });
  if (!initialValues) {
    redirect(`/workspaces/${workspaceId}`);
  }
  const plainWorkspace = JSON.parse(JSON.stringify(initialValues));
  return (
    <div className="w-full lg:max-w-4xl">
      <EditWorkspaceForm initialValues={plainWorkspace} />
    </div>
  );
};

export default WorkspaceIdSettingsPage;
