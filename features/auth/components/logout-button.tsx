"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import clsx from "clsx";

import { Button } from "@heroui/react";
import { LogOut } from "lucide-react";

import { authClient } from "@/features/auth/auth-client";

export interface LogoutButtonProps {
  className?: string;
  variant?: "default" | "nav";
}

export function LogoutButton({ className, variant = "default" }: LogoutButtonProps) {
  const router = useRouter();
  const [isPending, setIsPending] = useState(false);

  const handleSignOut = async () => {
    setIsPending(true);

    try {
      await authClient.signOut();
    } finally {
      setIsPending(false);
      router.push("/");
      router.refresh();
    }
  };

  if (variant === "nav") {
    return (
      <button
        className={clsx(className, isPending && "pointer-events-none opacity-50")}
        disabled={isPending}
        onClick={handleSignOut}
        type="button"
      >
        <LogOut className="size-4 shrink-0" />
        Выйти
      </button>
    );
  }

  return (
    <Button isPending={isPending} variant="outline" onPress={handleSignOut}>
      <LogOut className="size-4" />
      Выйти
    </Button>
  );
}
