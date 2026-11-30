import { headers } from "next/headers";

import { auth } from "@/features/auth/auth";

export async function getServerSession() {
  return auth.api.getSession({ headers: await headers() });
}
