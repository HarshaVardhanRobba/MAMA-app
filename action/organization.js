// ✅ File: @/action/organization.js
import { auth } from "@clerk/nextjs/server";
import { clerkClient } from "@clerk/clerk-sdk-node"; // server-side <only />
import { db } from "@/lib/prisma"; // make sure you import your DB

export async function getOrganization(orgId) {
  const { userId } = await auth();

  if (!userId) {
    console.error("❌ Unauthorized access to getOrganization");
    throw new Error("Unauthorized");
  }

  try {
    const organization = await clerkClient.organizations.getOrganization({
      organizationId: orgId,
    });

    return organization;
  } catch (err) {
    console.error(`❌ Failed to fetch organization (ID: ${orgId}):`, err);
    // Optional: throw a more informative error
    throw new Error("Organization not found or Clerk error");
  }
}

export async function getOrganizations(orgId) {
  const { userId } = await auth();

  if (!userId) {
    console.error("❌ Unauthorized access to getOrganizations");
    throw new Error("Unauthorized");
  }

  const user = await db.user.findUnique({
    where: { clerkUserId: userId },
  });

  if (!user) {
    console.error("❌ User not found in DB");
    throw new Error("User not found");
  }

  try {
    let allMemberships = [];
    let hasMore = true;
    let offset = 0;
    const limit = 100;

    // 🔁 Loop to fetch all pages of memberships
    while (hasMore) {
      const page = await clerkClient.organizations.getOrganizationMembershipList({
        organizationId: orgId,
        limit,
        offset,
      });

      if (page?.data?.length) {
        allMemberships = [...allMemberships, ...page.data];
        offset += page.data.length;
        hasMore = page.totalCount > offset;
      } else {
        hasMore = false;
      }
    }

    if (allMemberships.length === 0) {
      console.warn("⚠️ No memberships found for organization");
      return [];
    }

    console.log("👥 Clerk memberships:", allMemberships);

    const userIds = allMemberships
      .map((membership) => membership.publicUserData?.userId)
      .filter(Boolean);

    console.log("🔑 Extracted Clerk userIds:", userIds);

    const allDbUsers = await db.user.findMany();
    console.log("🧪 All users in DB:", allDbUsers);

    const users = await db.user.findMany({
      where: { clerkUserId: { in: userIds } },
    });

    console.log("📦 Matched users from DB:", users);
    return users;
  } catch (error) {
    console.error("❌ Failed to get organization members:", error);
    throw new Error("Failed to fetch organization members");
  }
}



