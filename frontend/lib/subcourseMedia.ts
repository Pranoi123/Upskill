import type { VideoLessonConfig } from "@/lib/subcourseVideoLessonsCatalog";

/** YouTube CDN thumbnail from /embed/{id} URL */
export function youtubeThumbnailFromEmbed(embedUrl: string): string | null {
  const m = embedUrl.match(/\/embed\/([^?&/]+)/);
  return m ? `https://i.ytimg.com/vi/${m[1]}/hqdefault.jpg` : null;
}

export function resolveLessonPreviewImage(
  lesson: VideoLessonConfig,
  subcourseThumbnail: string | null | undefined,
  domainImageUrl: string
): string {
  const yt = youtubeThumbnailFromEmbed(lesson.embedUrl);
  if (lesson.thumbnail && lesson.thumbnail.trim()) return lesson.thumbnail.trim();
  if (yt) return yt;
  if (subcourseThumbnail && subcourseThumbnail.trim()) return subcourseThumbnail.trim();
  return domainImageUrl;
}
