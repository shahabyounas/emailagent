import { people } from "@/lib/sample-data/people"
import type { Person } from "@/lib/types"

/**
 * The signed-in user. Auth.js with Microsoft Entra ID replaces this; until then
 * the sample admin is used so every Work and Manage screen is reachable.
 */
export function getCurrentUser(): Person {
  return people.priya
}
