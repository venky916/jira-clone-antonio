import { zValidator } from "@hono/zod-validator";
import { Hono } from "hono";
import { createWorkspaceSchema, updateWorkspaceSchema } from "../schemas";
import { sessionMiddleware } from "@/lib/session-middleware";
import { DATABASE_ID, IMAGES_BUCKET_ID, WORKSPACES_ID, MEMBERS_ID } from "@/config";
import { ID, Query } from "node-appwrite";
import { MemberRole } from "@/features/members/types";
import { generateInviteCode } from "@/lib/utils";
import { getMember } from "@/features/members/utils";
import { z } from "zod";
import { Workspace } from "../types";

const app = new Hono()
    .get("/", sessionMiddleware, async (c) => {
        const user = c.get("user");
        const tablesDB = c.get("tablesDB");
        const members = await tablesDB.listRows({
            databaseId: DATABASE_ID,
            tableId: MEMBERS_ID,
            queries: [Query.equal("userId", user.$id)]
        })
        if (members.total === 0) {
            return c.json({ data: { rows: [], total: 0 } })
        }

        const workspaceIds = members.rows.map((member) => member.workspaceId)
        const workspaces = await tablesDB.listRows({
            databaseId: DATABASE_ID,
            tableId: WORKSPACES_ID,
            queries: [
                Query.contains("$id", workspaceIds),
                Query.orderDesc("$createdAt")
            ]
        })



        return c.json({ data: workspaces })
    })
    .post("/",
        zValidator("form", createWorkspaceSchema),
        sessionMiddleware,
        async (c) => {
            const tablesDB = c.get("tablesDB")
            const user = c.get("user");
            const storage = c.get("storage")

            const { name, image } = c.req.valid("form");

            let uploadedImageUrl: string | undefined;

            if (image instanceof File) {
                const file = await storage.createFile({ bucketId: IMAGES_BUCKET_ID, fileId: ID.unique(), file: image })

                // const arrayBuffer = await storage.getFileView({
                //     bucketId: IMAGES_BUCKET_ID,
                //     fileId: file.$id
                // });

                uploadedImageUrl = file.$id
            }

            const workspace = await tablesDB.createRow({
                databaseId: DATABASE_ID,
                tableId: WORKSPACES_ID,
                rowId: ID.unique(),
                data: {
                    name,
                    userId: user.$id,
                    imageUrl: uploadedImageUrl,
                    inviteCode: generateInviteCode(10)
                }
            })

            await tablesDB.createRow({
                databaseId: DATABASE_ID,
                tableId: MEMBERS_ID,
                rowId: ID.unique(),
                data: {
                    userId: user.$id,
                    workspaceId: workspace.$id,
                    role: MemberRole.ADMIN
                }
            })

            return c.json({ data: workspace })
        }

    ).patch("/:workspaceId", sessionMiddleware, zValidator("form", updateWorkspaceSchema), async (c) => {
        const tablesDB = c.get("tablesDB");
        const storage = c.get("storage");
        const user = c.get("user")

        const { workspaceId } = c.req.param()
        const { name, image } = c.req.valid("form")

        const member = await getMember({ tablesDB, workspaceId, userId: user.$id });

        if (!member || member.role !== MemberRole.ADMIN) {
            return c.json({ error: "Unauthorized" }, 401)
        }

        let uploadedImageUrl: string | undefined;

        if (image instanceof File) {
            const file = await storage.createFile({ bucketId: IMAGES_BUCKET_ID, fileId: ID.unique(), file: image })
            uploadedImageUrl = file.$id
        }

        const workspace = await tablesDB.updateRow({
            databaseId: DATABASE_ID,
            tableId: WORKSPACES_ID,
            rowId: workspaceId,
            data: {
                name,
                userId: user.$id,
                imageUrl: uploadedImageUrl
            }
        })

        return c.json({ data: workspace })
    })
    .delete("/:workspaceId", sessionMiddleware, async (c) => {
        const tablesDB = c.get("tablesDB");
        const user = c.get("user")

        const { workspaceId } = c.req.param()
        const member = await getMember({ tablesDB, workspaceId, userId: user.$id });

        if (!member || member.role !== MemberRole.ADMIN) {
            return c.json({ error: "Unauthorized" }, 401)
        }

        // todo Delete members,projects,tasks 
        await tablesDB.deleteRow({
            databaseId: DATABASE_ID,
            tableId: WORKSPACES_ID,
            rowId: workspaceId
        })

        return c.json({ data: { $id: workspaceId } })
    }
    ).post("/:workspaceId/reset-invite-code", sessionMiddleware, async (c) => {
        const tablesDB = c.get("tablesDB");
        const user = c.get("user")

        const { workspaceId } = c.req.param()
        const member = await getMember({ tablesDB, workspaceId, userId: user.$id });

        if (!member || member.role !== MemberRole.ADMIN) {
            return c.json({ error: "Unauthorized" }, 401)
        }

        // todo Delete members,projects,tasks 
        const workspace = await tablesDB.updateRow({
            databaseId: DATABASE_ID,
            tableId: WORKSPACES_ID,
            rowId: workspaceId,
            data: {
                inviteCode: generateInviteCode(10)
            }
        })

        return c.json({ data: workspace })
    }
    )
    .post("/:workspaceId/join",
        sessionMiddleware,
        zValidator("json", z.object({ inviteCode: z.string() }))
        , async (c) => {
            const { workspaceId } = c.req.param()
            const { inviteCode } = c.req.valid("json")

            const tablesDB = c.get("tablesDB");
            const user = c.get("user")

            const member = await getMember({ tablesDB, workspaceId, userId: user.$id });

            if (member) {
                return c.json({ error: "You are already a member of this workspace" }, 400)
            }

            const workspace = await tablesDB.getRow<Workspace>({
                databaseId: DATABASE_ID,
                tableId: WORKSPACES_ID,
                rowId: workspaceId
            })

            if (workspace.inviteCode !== inviteCode) {
                return c.json({ error: "Invalid invite code" }, 400)
            }

            await tablesDB.createRow({
                databaseId: DATABASE_ID,
                tableId: MEMBERS_ID,
                rowId: ID.unique(),
                data: {
                    userId: user.$id,
                    workspaceId: workspace.$id,
                    role: MemberRole.MEMBER
                }
            })

            return c.json({ data: workspace })
        })


export default app;