"use client";

import React from "react";
import { StyledComponentsRegistry } from "./styled-components-registry";

export function Providers({ children }: { children: React.ReactNode }) {
  return <StyledComponentsRegistry>{children}</StyledComponentsRegistry>;
}
