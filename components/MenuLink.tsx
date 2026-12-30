"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ComponentProps } from "react";

type Props = Omit<ComponentProps<typeof Link>, "href"> & { href: string };

/** Link that also returns to the top when it points to the page already open. */
export function MenuLink({ href, onClick, ...props }: Props) {
  const pathname = usePathname();

  return (
    <Link
      {...props}
      href={href}
      onClick={(event) => {
        onClick?.(event);
        if (href.replace("#home", "") === pathname) window.scrollTo({ top: 0 });
      }}
    />
  );
}
