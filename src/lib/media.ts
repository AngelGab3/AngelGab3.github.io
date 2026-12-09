import fs from 'node:fs';
import path from 'node:path';

export type MediaFolderType = 'projects' | 'research' | 'events';

const IMAGE_EXTENSIONS = new Set(['.jpg', '.jpeg', '.png', '.webp', '.avif', '.gif']);

function normalizePublicPath(p: string): string {
  if (!p) return '';
  if (/^https?:\/\//i.test(p)) return p;
  return p.startsWith('/') ? p : `/${p}`;
}

function scanDiskMediaFolder(folderType: MediaFolderType, slug: string): string[] {
  const dir = path.join(process.cwd(), 'public', 'media', folderType, slug);
  if (!fs.existsSync(dir)) return [];

  try {
    const entries = fs.readdirSync(dir, { withFileTypes: true });
    return entries
      .filter((entry) => {
        if (!entry.isFile()) return false;
        if (entry.name.startsWith('.')) return false;
        const ext = path.extname(entry.name).toLowerCase();
        return IMAGE_EXTENSIONS.has(ext);
      })
      .map((entry) => entry.name)
      .sort((a, b) => a.localeCompare(b, undefined, { numeric: true, sensitivity: 'base' }))
      .map((name) => `/media/${folderType}/${slug}/${name}`);
  } catch {
    return [];
  }
}

export function resolveGalleryImages(
  folderType: MediaFolderType,
  slug: string,
  cover?: string,
  frontmatterImages: string[] = []
): { cover: string | null; gallery: string[] } {
  const diskImages = scanDiskMediaFolder(folderType, slug);
  const normalizedFrontmatter = frontmatterImages
    .filter((img) => typeof img === 'string' && img.trim().length > 0)
    .map(normalizePublicPath);

  const normalizedCover = cover && cover.trim().length > 0 ? normalizePublicPath(cover.trim()) : null;

  const seen = new Set<string>();
  const all: string[] = [];

  for (const item of [normalizedCover, ...normalizedFrontmatter, ...diskImages]) {
    if (!item || seen.has(item)) continue;
    seen.add(item);
    all.push(item);
  }

  let resolvedCover = normalizedCover;
  if (!resolvedCover && all.length > 0) {
    const explicitCover = all.find((img) => /(^|\/)cover\./i.test(img));
    resolvedCover = explicitCover ?? all[0];
  }

  return {
    cover: resolvedCover,
    gallery: all,
  };
}
