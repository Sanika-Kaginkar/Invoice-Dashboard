import type { ReactNode } from "react";

export type TagProps = {
  label: string;
  icon?: ReactNode;
  className?: string;
  onClick?: () => void;
  ariaLabel?: string;
};