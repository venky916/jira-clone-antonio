import { getCurrent } from "@/features/auth/queries";
import { EditProjectForm } from "@/features/projects/components/edit-project-form";
import { getProject } from "@/features/projects/queries";
import { redirect } from "next/navigation";
import React from "react";

interface ProjectIdSettingsPageProps {
  params: Promise<{ workspaceId: string; projectId: string }>;
}

const ProjectIdSettingsPage = async ({
  params,
}: ProjectIdSettingsPageProps) => {
  const user = getCurrent();
  if (!user) redirect("/sign-in");
  const { workspaceId, projectId } = await params;

  const initialValues = await getProject({ projectId });
  const plainProject = JSON.parse(JSON.stringify(initialValues));
  return (
    <div className="w-full max-w-4xl">
      <EditProjectForm initialValues={plainProject} />
    </div>
  );
};

export default ProjectIdSettingsPage;
