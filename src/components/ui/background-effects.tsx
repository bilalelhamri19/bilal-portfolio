"use client";

import * as React from "react";

export default function BackgroundEffects() {
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      aria-hidden
    >
      <div className="absolute inset-0 bg-grid-pattern bg-[size:64px_64px] opacity-40 mask-fade-b" />
      <div
        className="absolute -top-40 left-1/4 h-[520px] w-[520px] rounded-full blur-[130px] opacity-25 dark:opacity-15"
        style={{
          background:
            "radial-gradient(circle, rgb(var(--primary-color)) 0%, transparent 70%)",
        }}
      />
      <div
        className="absolute top-1/3 -right-24 h-[460px] w-[460px] rounded-full blur-[140px] opacity-20 dark:opacity-10"
        style={{
          background:
            "radial-gradient(circle, rgb(var(--secondary-color)) 0%, transparent 70%)",
        }}
      />
    </div>
  );
}
