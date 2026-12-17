/* GithubIcon — official GitHub mark via simple-icons (lucide removed
 * its brand icons; brand marks belong to simple-icons anyway).
 */
import { siGithub } from "simple-icons";
import { SimpleIcon } from "@/components/icons/SimpleIcon";

export function GithubIcon({ size = 14, color = "currentColor" }: { size?: number; color?: string }) {
  return <SimpleIcon icon={siGithub} size={size} color={color} />;
}
