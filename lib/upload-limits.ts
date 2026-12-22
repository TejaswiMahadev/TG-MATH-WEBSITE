export const limits = { resume: 10, deck: 25, report: 25, video: 100 } as const;
export type Kind = keyof typeof limits;

export function validUpload(kind: Kind, size: number, name: string) {
  return Object.hasOwn(limits, kind) && typeof name === "string" && !!name &&
    Number.isSafeInteger(size) && size > 0 && size <= limits[kind] * 1_000_000 &&
    (kind !== "resume" || /\.pdf$/i.test(name)) &&
    (kind !== "video" || /\.(mp4|mov|webm|m4v)$/i.test(name));
}
