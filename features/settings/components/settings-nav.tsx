"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import clsx from "clsx";

import { Building2, Users } from "lucide-react";

import {
  SETTINGS_NAV_ITEM_ACTIVE_CLASS,
  SETTINGS_NAV_ITEM_CLASS,
  SETTINGS_NAV_ITEM_INACTIVE_CLASS,
} from "@/features/settings/nav-item-class";

const NAV_ITEMS = [
  { href: "/settings/users", label: "Пользователи", icon: Users },
  { href: "/settings/departments", label: "Отделы", icon: Building2 },
];

export function SettingsNav() {
  const pathname = usePathname();

  return (
    <nav className="flex flex-col gap-1 p-4">
      {NAV_ITEMS.map(({ href, label, icon: Icon }) => {
        const isActive = pathname === href || pathname.startsWith(`${href}/`);

        return (
          <Link
            key={href}
            className={clsx(
              SETTINGS_NAV_ITEM_CLASS,
              isActive ? SETTINGS_NAV_ITEM_ACTIVE_CLASS : SETTINGS_NAV_ITEM_INACTIVE_CLASS,
            )}
            href={href}
          >
            <Icon className="size-4 shrink-0" />
            {label}
          </Link>
        );
      })}
    </nav>
  );
}
