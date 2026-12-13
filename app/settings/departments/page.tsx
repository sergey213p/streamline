import { desc } from "drizzle-orm";
import { Table } from "@heroui/react";

import { db } from "@/db";
import { department } from "@/db/schema";
import { CreateDepartmentModal } from "@/features/departments/components/create-department-modal";

export const instant = false;

const dateFormatter = new Intl.DateTimeFormat("ru-RU", {
  dateStyle: "short",
  timeStyle: "short",
});

export default async function SettingsDepartmentsPage() {
  const departments = await db.select().from(department).orderBy(desc(department.createdAt));

  return (
    <div className="flex h-full flex-col gap-6 p-6">
      <div className="flex items-center justify-between gap-4">
        <h1 className="text-2xl font-semibold">Отделы</h1>
        <CreateDepartmentModal />
      </div>

      {departments.length === 0 ? (
        <p className="text-muted">Отделов пока нет</p>
      ) : (
        <Table>
          <Table.ScrollContainer>
            <Table.Content aria-label="Отделы" className="min-w-[480px]">
              <Table.Header>
                <Table.Column isRowHeader>Название</Table.Column>
                <Table.Column>Создан</Table.Column>
              </Table.Header>
              <Table.Body>
                {departments.map((item) => (
                  <Table.Row key={item.id}>
                    <Table.Cell>{item.name}</Table.Cell>
                    <Table.Cell>{dateFormatter.format(item.createdAt)}</Table.Cell>
                  </Table.Row>
                ))}
              </Table.Body>
            </Table.Content>
          </Table.ScrollContainer>
        </Table>
      )}
    </div>
  );
}
