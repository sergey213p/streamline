import { redirect } from "next/navigation";

import { LoginForm } from "@/features/auth/components/login-form";
import { getServerSession } from "@/features/auth/server";

export const instant = false;

export default async function Home() {
  const session = await getServerSession();

  if (session) {
    redirect(session.user.role === "admin" ? "/settings" : "/board");
  }

  return (
    <div className="flex min-h-screen items-center justify-center p-4">
      <LoginForm />
    </div>
  );
}
