// Container.types.ts
import type { ReactNode } from "react";

export type ContainerProps = {
  size?: "p-2" | "p-4" | "p-6" | "p-8";
  children: ReactNode;
  className?: string;
};
