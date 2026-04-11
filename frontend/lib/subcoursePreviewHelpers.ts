import { youtubeThumbnailFromEmbed } from "@/lib/subcourseMedia";
import type { VideoLessonConfig } from "@/lib/subcourseVideoLessonsCatalog";
import { DOMAIN_CATALOG } from "@/components/dashboard/domainCatalog";

export function getSubcourseMedia(slug: string): { subThumb: string | null; domainUrl: string } {
  for (const d of DOMAIN_CATALOG) {
    const sub = d.subcourses.find((s) => s.slug === slug);
    if (sub) return { subThumb: sub.thumbnail ?? null, domainUrl: d.imageUrl };
  }
  return { subThumb: null, domainUrl: "" };
}

export function buildPreviewChain(
  lesson: VideoLessonConfig | null,
  subThumb: string | null,
  domainUrl: string
): string[] {
  const fallback = "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800";
  const baseDomain = domainUrl || fallback;
  if (!lesson) return [baseDomain];
  const list: string[] = [];
  const add = (u: string | null | undefined) => {
    if (u && u.trim() && !list.includes(u)) list.push(u.trim());
  };
  add(lesson.thumbnail);
  add(youtubeThumbnailFromEmbed(lesson.embedUrl) ?? undefined);
  add(subThumb ?? undefined);
  add(domainUrl || undefined);
  add(fallback);
  return list.length ? list : [baseDomain];
}

export function formatDurationMins(mins: number): string {
  if (mins < 60) return `${mins} min`;
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  return m > 0 ? `${h}h ${m}m` : `${h}h`;
}
