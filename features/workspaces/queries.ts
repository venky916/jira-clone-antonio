"use server"

import { Query } from "node-appwrite"
import { DATABASE_ID, MEMBERS_ID, WORKSPACES_ID } from "@/config"
import { getMember } from "../members/utils"
import { Workspace } from "./types"
import { createSessionClient } from "@/lib/appwrite"

export const getWorkspaces = async () => {
    try {
        const { account, tablesDB } = await createSessionClient()
        const user = await account.get();

        const members = await tablesDB.listRows({
            databaseId: DATABASE_ID,
            tableId: MEMBERS_ID,
            queries: [Query.equal("userId", user.$id)]
        })
        if (members.total === 0) {
            return { rows: [], total: 0 }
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

        return workspaces
    } catch (error) {
        return { rows: [], total: 0 };
    }

}

interface GetWorkspaceProps {
    workspaceId: string
}

export const getWorkspace = async ({ workspaceId }: GetWorkspaceProps) => {
    try {
        const { account, tablesDB } = await createSessionClient()
        const user = await account.get();

        const member = await getMember({ tablesDB, workspaceId, userId: user.$id });

        if (!member) {
            return null
        }

        const workspace = await tablesDB.getRow<Workspace>({
            databaseId: DATABASE_ID,
            tableId: WORKSPACES_ID,
            rowId: workspaceId
        })

        return workspace
    } catch (error) {
        return null;
    }

}

interface GetWorkspaceInfoProps {
    workspaceId: string
}

export const getWorkspaceInfo = async ({ workspaceId }: GetWorkspaceInfoProps) => {
    try {
        const { tablesDB } = await createSessionClient()

        const workspace = await tablesDB.getRow<Workspace>({
            databaseId: DATABASE_ID,
            tableId: WORKSPACES_ID,
            rowId: workspaceId
        })

        return {
            name: workspace.name
        }
    } catch (error) {
        return null;
    }

}