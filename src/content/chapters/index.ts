import type { ChapterContent, ChapterSlug } from "../types";
import { grundlagen, indikatoren } from "./k0-k1";
import { kurzeFrist } from "./k2";
import { mittlereFrist } from "./k3";
import { langeFrist } from "./k4";
import { offeneVolkswirtschaft } from "./k5";

export const chapters: ChapterContent[] = [
  grundlagen,
  indikatoren,
  kurzeFrist,
  mittlereFrist,
  langeFrist,
  offeneVolkswirtschaft,
];

export const chapterTitles: Record<ChapterSlug, string> = Object.fromEntries(
  chapters.map((c) => [c.slug, c.title]),
) as Record<ChapterSlug, string>;
