/* cn — clsx + tailwind-merge utility for component class merging.
 * Alias: "@/lib/utils" as registered in components.json.
 */
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/** Merges Tailwind classes safely, later arguments win. */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}