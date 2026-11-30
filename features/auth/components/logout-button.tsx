"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import { Button } from "@heroui/react";
import { LogOut } from "lucide-react";

import { authClient } from "@/features/auth/auth-client";

export function LogoutButton() {
  const router = useRouter();
  const [isPending, setIsPending] = useState(false);

  const handleSignOut = async () => {
    setIsPending(true);
    await authClient.signOut();
    router.push("/login");
    router.refresh();
  };

  return (
    <Button isPending={isPending} variant="outline" onPress={handleSignOut}>
      <LogOut className="size-4" />
      Выйти
    </Button>
  );
}
