import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

/** Single reading column; every section, the header and the footer share it. */
export function Container({ className, ...props }: ComponentProps<"div">) {
  return <div className={cn("mx-auto w-full max-w-2xl px-5 sm:px-6", className)} {...props} />;
}
