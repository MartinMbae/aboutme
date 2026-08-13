"use client";

import type { ReactNode } from "react";
import ClickSpark from "@/components/ClickSpark";

export function SiteEffects({ children }: { children: ReactNode }) {
  return (
    <ClickSpark
      sparkColor="#c45c26"
      sparkSize={8}
      sparkRadius={18}
      sparkCount={7}
      duration={420}
    >
      <div className="relative min-h-full">{children}</div>
    </ClickSpark>
  );
}
