import { db } from "@/db";
import { users } from "@/db/schema";
import { currentUser } from "@clerk/nextjs/server";
import { eq } from "drizzle-orm";

export async function syncUser() {
  const user = await currentUser();

  if (!user) {
    return null;
  }

  const email = user.emailAddresses[0]?.emailAddress;
  const name = `${user.firstName || ""} ${user.lastName || ""}`.trim();
  const imageUrl = user.imageUrl;

  try {
    // Check if user exists
    const existingUser = await db.query.users.findFirst({
      where: eq(users.clerkId, user.id),
    });

    if (existingUser) {
      // Update if needed
      if (
        existingUser.email !== email ||
        existingUser.name !== name ||
        existingUser.imageUrl !== imageUrl
      ) {
        await db
          .update(users)
          .set({
            email,
            name,
            imageUrl,
            updatedAt: new Date(),
          })
          .where(eq(users.clerkId, user.id));
        
        console.log("User updated in DB:", user.id);
      }
    } else {
      // Insert new user
      await db.insert(users).values({
        clerkId: user.id,
        email,
        name,
        imageUrl,
      });
      
      console.log("New user synced to DB:", user.id);
    }

    return true;
  } catch (error) {
    console.error("Error syncing user to DB:", error);
    return false;
  }
}
