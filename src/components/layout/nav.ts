import {
  BookOpen,
  Bot,
  Brain,
  ClipboardCheck,
  FileQuestion,
  FunctionSquare,
  GraduationCap,
  LayoutDashboard,
  Library,
  LineChart,
  NotebookPen,
  Search,
  Star,
  Target,
  TrendingUp,
  type LucideIcon,
} from "lucide-react";

export interface NavItem {
  href: string;
  label: string;
  icon: LucideIcon;
}

export const navGroups: { label: string; items: NavItem[] }[] = [
  {
    label: "Überblick",
    items: [
      { href: "/", label: "Dashboard", icon: LayoutDashboard },
      { href: "/klausuranalyse", label: "Klausuranalyse", icon: LineChart },
    ],
  },
  {
    label: "Lernen",
    items: [
      { href: "/kapitel", label: "Kapitel", icon: BookOpen },
      { href: "/phillipskurve", label: "Phillipskurve", icon: TrendingUp },
      { href: "/glossar", label: "Glossar", icon: Library },
      { href: "/formeln", label: "Formeln", icon: FunctionSquare },
      { href: "/fragen", label: "Folienfragen", icon: FileQuestion },
    ],
  },
  {
    label: "Üben",
    items: [
      { href: "/quiz", label: "Quiz", icon: Target },
      { href: "/karteikarten", label: "Karteikarten", icon: Brain },
      { href: "/klausuren", label: "Klausuren", icon: ClipboardCheck },
      { href: "/tutor", label: "Lern-Assistent", icon: Bot },
    ],
  },
  {
    label: "Persönlich",
    items: [
      { href: "/notizen", label: "Notizen", icon: NotebookPen },
      { href: "/favoriten", label: "Favoriten", icon: Star },
      { href: "/suche", label: "Suche", icon: Search },
    ],
  },
];

export const brand = { name: "Makro Kompakt", icon: GraduationCap };

export function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
}
