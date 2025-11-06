// lib/checkUser.js
import { auth, currentUser } from "@clerk/nextjs/server";
import { db } from "./prisma"; // adjust this path if needed

export const checkUser = async () => {
  const { userId } = auth();

  // ⛔ If user is not authenticated
  if (!userId) return null;

  const user = await currentUser();

  try {
    // ✅ Check if user already exists in your DB
    const existingUser = await db.user.findUnique({
      where: { clerkUserId: user.id },
    });

    if (existingUser) return existingUser;

    // ✅ If not, create them
    const name = `${user.firstName || ""} ${user.lastName || ""}`.trim();

    const newUser = await db.user.create({
      data: {
        clerkUserId: user.id,
        name,
        email: user.emailAddresses[0]?.emailAddress || "",
        imageUrl: user.imageUrl,
      },
    });

    return newUser;
  } catch (error) {
    console.error("❌ Error in checkUser:", error);
    return null;
  }
};
