"use client";

import { usePathname } from "next/navigation";
import { routes } from "@/lib/navigation";

/** The page's index in the site ("01"), drawn huge and outlined behind the cover. Decorative. */
export function PageNumeral() {
  const pathname = usePathname();
  const route = routes.find((r) => r.path !== "/" && r.path === pathname);
  if (!route) return null;
  return (
    <span className="cv-num" aria-hidden="true">
      {route.index}
    </span>
  );
}
