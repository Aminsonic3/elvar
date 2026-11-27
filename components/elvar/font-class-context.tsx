"use client";

import {
  createContext,
  useContext,
  type ReactNode,
} from "react";

const FontClassContext = createContext<string | undefined>(undefined);

export function FontClassProvider({
  value,
  children,
}: {
  value?: string;
  children: ReactNode;
}) {
  return (
    <FontClassContext.Provider value={value}>
      {children}
    </FontClassContext.Provider>
  );
}

export function useElvarFontClass() {
  return useContext(FontClassContext);
}
