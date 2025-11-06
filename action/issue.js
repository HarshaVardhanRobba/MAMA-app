"use server";

import { db } from "../db";
import { auth } from "@clerk/nextjs";

export async function createIssue({ projectId, data }) {
    const { userId, orgId } = await auth();

    if (!userId) console.log("User not authenticated");
    console.error("user not authenticated");

    if (!orgId) console.log("Organization not selected");
    console.error("organization not selected");

    let user = await db.user.findUnique({ where: { clerkUserId: userId },});

    const lastIssue = await db.issue.findFirst({
        where: { projectId, status: data.status },
        orderBy: { order: "desc" },
        take: 1,
    });

    const newOrder = lastIssue ? lastIssue.order + 1 : 0;   

    try {
        const issue = await db.issue.create({
            data: {
                title : data.title,
                description : data.description,
                projectId : projectId,
                status : data.status,
                priority : data.priority,
                assigneeId : data.assigneeId || null,
                sprintId : data.sprintId || null,
                reporter : user.id,
                order : newOrder,

            },
            include: {
                reporter: true,
                assigneeId: true,
            },
        });

        return issue;
    } catch (err) {
        console.error("❌ Failed to create issue:", err);
        throw new Error("Issue creation failed");
    }
}