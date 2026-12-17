"use client";

import { createContext, useContext, type ReactNode } from "react";
import { RELEASE, type Release } from "@/config/releases";

const ReleaseContext = createContext<Release>(RELEASE);

export function ReleaseProvider({
  release,
  children,
}: {
  release: Release;
  children: ReactNode;
}) {
  return <ReleaseContext.Provider value={release}>{children}</ReleaseContext.Provider>;
}

export function useRelease(): Release {
  return useContext(ReleaseContext);
}
