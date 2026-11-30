import "dotenv/config";

import { auth } from "../features/auth/auth";
import { db } from "../db";

const username = process.env.SEED_USERNAME ?? "admin";
const password = process.env.SEED_PASSWORD ?? "admin1234";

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

    console.log(`✅ Пользователь создан: ${username}`);
    console.log(`   username: ${username}`);
    console.log(`   password: ${password}`);
    console.log(`   email:    ${result.user.email}`);
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    if (message.toLowerCase().includes("already")) {
      console.log(`ℹ️  Пользователь "${username}" уже существует, пропускаем`);
    } else {
      throw error;
    }
  }
}

seed()
  .catch((error) => {
    console.error("❌ Ошибка при создании пользователя:", error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await db.$client.end();
  });
