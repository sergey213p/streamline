import { z } from "zod";

export const departmentSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Название отдела должно содержать минимум 2 символа")
    .max(100, "Название отдела должно содержать максимум 100 символов"),
});

export type CreateDepartmentValues = z.infer<typeof departmentSchema>;
