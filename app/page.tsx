import { redirect } from "next/navigation";

import { getServerSession } from "@/features/auth/server";

export const instant = false;

export default async function Home() {
  const session = await getServerSession();

  redirect(session ? "/board" : "/login");
}
