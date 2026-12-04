/** Notenschlüssel der Modulprüfung (Punkte ≥ Grenze → Note) */
export const gradingScale: { min: number; grade: number }[] = [
  { min: 86, grade: 1.0 },
  { min: 82, grade: 1.3 },
  { min: 77, grade: 1.7 },
  { min: 73, grade: 2.0 },
  { min: 68, grade: 2.3 },
  { min: 64, grade: 2.7 },
  { min: 59, grade: 3.0 },
  { min: 55, grade: 3.3 },
  { min: 50, grade: 3.7 },
  { min: 45, grade: 4.0 },
  { min: 0, grade: 5.0 },
];

export function gradeFor(points: number): number {
  return gradingScale.find((g) => points >= g.min)?.grade ?? 5.0;
}
