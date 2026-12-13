import "dotenv/config";

import { eq } from "drizzle-orm";

import { auth } from "@/features/auth/auth";
import { db } from "@/db";
import { user } from "@/db/schema";
import { env } from "@/lib/env";

const username = env.STREAMLINE_USERNAME;
const password = env.STREAMLINE_PASSWORD;

async function seed() {
  const email = `${username}@streamline.local`;

  try {
    const result = await auth.api.signUpEmail({
      body: {
        email,
        name: username,
        password,
        username,
      },
    });

    await db.update(user).set({ superuser: true }).where(eq(user.id, result.user.id));

    console.log(`✅ User created: ${username}`);
    console.log(`   username: ${username}`);
    console.log(`   password: ${password}`);
    console.log(`   email:    ${result.user.email}`);
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    if (message.toLowerCase().includes("already")) {
      const existing = await db
        .select({ id: user.id })
        .from(user)
        .where(eq(user.email, email))
        .limit(1);

      if (existing[0]) {
        await db.update(user).set({ superuser: true }).where(eq(user.id, existing[0].id));
      }

      console.log(`ℹ️  User "${username}" already exists, promoted to superuser`);
    } else {
      throw error;
    }
  }
}

seed()
  .catch((error) => {
    console.error("❌ Error creating user:", error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await db.$client.end();
  });
