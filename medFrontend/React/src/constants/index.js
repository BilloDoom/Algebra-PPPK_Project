import { Home, User, ClipboardList, Dna, FileClock } from "lucide-react";

export const navLinks = [
  {
    text: "Home",
    href: "/",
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
    text: "Medical History",
    href: "/medical-history",
    icon: FileClock,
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
