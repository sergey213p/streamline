import { redirect } from "next/navigation";

import { LogoutButton } from "@/features/auth/components/logout-button";
import { getServerSession } from "@/features/auth/server";

export const instant = false;

export default async function BoardPage() {
  const session = await getServerSession();

  if (!session) {
    redirect("/");
  }

  if (session.user.role === "admin") {
    redirect("/settings");
  }

  return (
    <div className="flex min-h-screen flex-col">
      <header className="flex items-center justify-between border-b border-border px-6 py-4">
        <h1 className="text-xl font-semibold">Канбан-доска</h1>
        <LogoutButton />
      </header>
      <main className="flex flex-1 items-center justify-center p-6">
        <p className="text-muted">Канбан-доска</p>
      </main>
    </div>
  );
}
