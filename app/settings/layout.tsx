import clsx from "clsx";
import { redirect } from "next/navigation";

import { LogoutButton } from "@/features/auth/components/logout-button";
import { getServerSession } from "@/features/auth/server";
import { SettingsNav } from "@/features/settings/components/settings-nav";
import {
  SETTINGS_NAV_ITEM_CLASS,
  SETTINGS_NAV_ITEM_INACTIVE_CLASS,
} from "@/features/settings/nav-item-class";

export const instant = false;

export default async function SettingsLayout({ children }: LayoutProps<"/settings">) {
  const session = await getServerSession();

  if (!session) {
    redirect("/");
  }

  if (!session.user.superuser) {
    redirect("/board");
  }

  return (
    <div className="flex h-screen w-full">
      <aside className="flex h-screen w-64 shrink-0 flex-col border-r border-border">
        <div className="px-6 py-4">
          <h1 className="text-xl font-semibold">Настройки</h1>
        </div>
        <SettingsNav />
        <div className="mt-auto p-4">
          <LogoutButton
            className={clsx(SETTINGS_NAV_ITEM_CLASS, SETTINGS_NAV_ITEM_INACTIVE_CLASS)}
            variant="nav"
          />
        </div>
      </aside>
      <main className="flex-1 min-w-0">{children}</main>
    </div>
  );
}
