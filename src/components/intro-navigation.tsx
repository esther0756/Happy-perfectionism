"use client";

import Link from "next/link";
import { useSyncExternalStore, type ReactNode } from "react";
import { ScrollToTopLink } from "./scroll-to-top-link";

const introKey = "happy-perfectionism:intro-completed";
type LinkProps = { className: string; children: ReactNode };

function completedIntro() {
  try {
    return localStorage.getItem(introKey) === "1";
  } catch {
    return false;
  }
}

function subscribe(listener: () => void) {
  window.addEventListener("storage", listener);
  return () => window.removeEventListener("storage", listener);
}

export function EntranceLink(props: LinkProps) {
  const completed = useSyncExternalStore(subscribe, completedIntro, () => false);
  return <ScrollToTopLink {...props} href={completed ? "/test" : "/intro"} />;
}

export function IntroStartLink(props: LinkProps) {
  return (
    <Link {...props} href="/test" scroll={false} onNavigate={() => {
      try {
        localStorage.setItem(introKey, "1");
      } catch {
        // The test remains available when browser storage is blocked.
      }
      window.scrollTo({ top: 0, behavior: "instant" });
    }} />
  );
}
