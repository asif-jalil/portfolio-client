"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import type { Project } from "@/data/projects";

type WorkState = {
  active: Project | null;
  setActive: (p: Project | null) => void;
};

const WorkCtx = createContext<WorkState>({
  active: null,
  setActive: () => {},
});

export function WorkProvider({ children }: { children: ReactNode }) {
  const [active, setActive] = useState<Project | null>(null);
  return (
    <WorkCtx.Provider value={{ active, setActive }}>
      {children}
    </WorkCtx.Provider>
  );
}

export const useWork = () => useContext(WorkCtx);
