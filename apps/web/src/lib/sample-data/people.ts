import type { Person } from "@/lib/types"

export const people: Record<Person["id"], Person> = {
  amira: {
    id: "amira",
    initials: "AK",
    name: "Amira Khan",
    firstName: "Amira",
    role: "Operations coordinator",
    isAdmin: false,
    email: "amira.khan@northline.example",
  },
  daniel: {
    id: "daniel",
    initials: "DO",
    name: "Daniel Osei",
    firstName: "Daniel",
    role: "Account manager",
    isAdmin: false,
    email: "daniel.osei@northline.example",
  },
  priya: {
    id: "priya",
    initials: "PS",
    name: "Priya Shah",
    firstName: "Priya",
    role: "Operations manager · Admin",
    isAdmin: true,
    email: "priya.shah@northline.example",
  },
  ben: {
    id: "ben",
    initials: "BE",
    name: "Ben",
    firstName: "Ben",
    role: "Operations coordinator",
    isAdmin: false,
    email: "ben@northline.example",
  },
}

export const organisation = { name: "Northline Freight", branch: "UK" }
