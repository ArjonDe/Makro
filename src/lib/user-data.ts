import "server-only";
import { prisma } from "./prisma";

export async function getFavoriteSet(userId: string) {
  const favs = await prisma.favorite.findMany({ where: { userId }, select: { itemType: true, itemKey: true } });
  return new Set(favs.map((f) => `${f.itemType}:${f.itemKey}`));
}

export async function getCompletedSections(userId: string) {
  const rows = await prisma.sectionProgress.findMany({ where: { userId, completed: true }, select: { sectionKey: true } });
  return new Set(rows.map((r) => r.sectionKey));
}
