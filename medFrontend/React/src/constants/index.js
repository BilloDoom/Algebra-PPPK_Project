import { Home, User, ClipboardList, Dna } from "lucide-react";

export const navLinks = [
  {
    text: "Home",
    href: "/home",
    icon: Home,
  },
  {
    text: "Patients",
    href: "/patients",
    icon: User,
  },
  {
    separator: true,
  },
  {
    text: "Examinations",
    href: "/examinations",
    icon: ClipboardList,
  },
  {
    separator: true,
  },
  {
    text: "Diseases",
    href: "/diseases",
    icon: Dna,
  },
];
