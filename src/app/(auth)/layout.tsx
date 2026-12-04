import { GraduationCap } from "lucide-react";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <div className="relative hidden flex-col justify-between bg-gradient-to-br from-primary via-blue-700 to-indigo-900 p-10 text-white lg:flex">
        <div className="flex items-center gap-2 text-xl font-bold">
          <GraduationCap className="h-7 w-7" /> Makro Kompakt
        </div>
        <div className="space-y-4">
          <h2 className="text-3xl font-bold leading-tight">Makroökonomie verstehen – und die Klausur bestehen.</h2>
          <ul className="space-y-2 text-white/85">
            <li>✓ Alle 5 Kapitel der Vorlesung, ausführlich erklärt</li>
            <li>✓ Glossar, Formeldatenbank, Folienfragen mit Musterantworten</li>
            <li>✓ Karteikarten mit Spaced Repetition</li>
            <li>✓ 4 Altklausuren + 10 Probeklausuren mit automatischer Korrektur</li>
            <li>✓ Phillipskurven-Modul mit interaktiven Grafiken</li>
          </ul>
        </div>
        <p className="text-sm text-white/70">Prof. Dr. Erhardt · FH Südwestfalen · WiSe 2026/27 · Klausur am 01.02.2027</p>
      </div>
      <div className="flex items-center justify-center p-6">{children}</div>
    </div>
  );
}
