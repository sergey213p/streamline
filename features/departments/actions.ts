"use server";

import { db } from "@/db";
import { department } from "@/db/schema";
import { getServerSession } from "@/features/auth/server";
import { departmentSchema } from "@/features/departments/schemas";

export type CreateDepartmentResult = { ok: true } | { ok: false; error: string };

const UNIQUE_VIOLATION = "23505";

export async function createDepartment(input: unknown): Promise<CreateDepartmentResult> {
  const session = await getServerSession();

  if (!session || !session.user.superuser) {
    return { ok: false, error: "Недостаточно прав для создания отдела" };
  }

  const parsed = departmentSchema.safeParse(input);

  if (!parsed.success) {
    return { ok: false, error: parsed.error.issues[0]?.message ?? "Некорректные данные" };
  }

  try {
    await db.insert(department).values({ name: parsed.data.name });
  } catch (error) {
    if (error && typeof error === "object" && "code" in error && error.code === UNIQUE_VIOLATION) {
      return { ok: false, error: "Отдел с таким названием уже существует" };
    }

    return { ok: false, error: "Не удалось сохранить отдел. Попробуйте снова" };
  }

  return { ok: true };
}
