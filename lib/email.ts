import type { EmailAddress } from "@/data/types";

/*
 * The address reaches the page only as base64, so neither the HTML nor the
 * hydration payload contains it in a readable form. It is decoded in the
 * browser at the moment a visitor sends or copies it.
 */

export function encodeEmail({ user, domain }: EmailAddress): string {
  return btoa(`${user}@${domain}`);
}

export function decodeEmail(encoded: string): string {
  return atob(encoded);
}
