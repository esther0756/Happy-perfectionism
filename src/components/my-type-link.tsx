"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useApp } from "@/lib/state";

export function MyTypeLink() {
  const { data, ready } = useApp();
  const label = <>나의 유형 알아보기 <ArrowRight size={16} aria-hidden="true" /></>;
  if (!ready) return <button className="button secondary" disabled>{label}</button>;
  const href = data.profileFromAssessment && data.selectedProfile
    ? `/types/${data.selectedProfile}`
    : "/test";
  return <Link className="button secondary" href={href} prefetch={false}>{label}</Link>;
}
