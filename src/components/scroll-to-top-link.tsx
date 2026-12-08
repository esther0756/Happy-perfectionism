"use client";

import Link from "next/link";
import type { ComponentProps } from "react";

export function ScrollToTopLink(
  props: Pick<ComponentProps<typeof Link>, "href" | "className" | "children">,
) {
  return (
    <Link
      {...props}
      scroll={false}
      onNavigate={() => window.scrollTo({ top: 0, behavior: "instant" })}
    />
  );
}
