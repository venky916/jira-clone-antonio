import { getCurrent } from "@/features/auth/queries";
import { MemberList } from "@/features/members/components/member-list";
import { redirect } from "next/navigation";

const WorkspaceIdMembersPage = () => {
  const user = getCurrent();
  if (!user) redirect("/sign-in");

  return (
    <div className="w-full lg:max-w-4xl">
      <MemberList />
    </div>
  );
};

export default WorkspaceIdMembersPage;
