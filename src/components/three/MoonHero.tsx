"use client";

import dynamic from "next/dynamic";

const MoonScene = dynamic(
  () => import("./MoonScene").then((m) => m.MoonScene),
  {
    ssr: false,
    loading: () => (
      <div className="w-full h-full flex items-center justify-center">
        <div className="w-64 h-64 rounded-full bg-gradient-radial from-[rgba(74,158,173,0.06)] to-transparent animate-pulse" />
      </div>
    ),
  }
);

export function MoonHero() {
  return (
    <div className="w-full h-full" aria-hidden="true">
      <MoonScene />
    </div>
  );
}
