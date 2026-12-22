export const limits = { resume: 10, deck: 25, report: 25, video: 100 } as const;
export type Kind = keyof typeof limits;

export function validUpload(kind: Kind, size: number, name: string) {
  return Object.hasOwn(limits, kind) && typeof name === "string" && !!name &&
    Number.isSafeInteger(size) && size > 0 && size <= limits[kind] * 1_000_000 &&
    (kind !== "resume" || /\.pdf$/i.test(name)) &&
    (kind !== "video" || /\.(mp4|mov|webm|m4v)$/i.test(name));
}

export const maxImages = 10;
export function isImage(name: string) {
  return /\.(jpe?g|png|webp|gif|bmp|avif|heic|heif|tiff?|svg)$/i.test(name);
}

export function reportError(files: readonly { name: string; size: number }[]) {
  if (files.length > maxImages) return `Choose up to ${maxImages} images.`;
  if (files.length > 1 && !files.every(file => isImage(file.name))) {
    return "Choose images together, or upload one report or one video on its own.";
  }
  if (files.some(file => !file.size)) return "Remove empty files before continuing.";
  const video = files.length === 1 && /\.(mp4|mov|webm|m4v)$/i.test(files[0].name);
  if (files.reduce((sum, file) => sum + file.size, 0) > (video ? limits.video : limits.report) * 1_000_000) {
    return video ? "Choose a video up to 100 MB." : "Keep the report or image selection within 25 MB total.";
  }
  return "";
}

// Stored object names are sanitized to letters, numbers, dots, dashes and underscores.
// A single path remains compatible with existing rows.
export function reportPaths(value?: string | null) {
  return value?.startsWith("report/") ? value.split("|") : [];
}
