import { z } from "zod";

export const loginSchema = z.object({
  username: z
    .string()
    .min(3, "Имя пользователя должно содержать минимум 3 символа")
    .max(30, "Имя пользователя должно содержать максимум 30 символов"),
  password: z
    .string()
    .min(8, "Пароль должен содержать минимум 8 символов")
    .max(128, "Пароль должен содержать максимум 128 символов"),
});

export type LoginValues = z.infer<typeof loginSchema>;
