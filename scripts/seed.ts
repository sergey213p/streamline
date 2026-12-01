import "dotenv/config";

import { auth } from "@/features/auth/auth";
import { db } from "@/db";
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

    console.log(`✅ User created: ${username}`);
    console.log(`   username: ${username}`);
    console.log(`   password: ${password}`);
    console.log(`   email:    ${result.user.email}`);
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    if (message.toLowerCase().includes("already")) {
      console.log(`ℹ️  User "${username}" already exists, skipping`);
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
