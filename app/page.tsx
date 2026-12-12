import { readdir } from "node:fs/promises";
import path from "node:path";
import PortfolioExperience, {
  type MediaAsset,
  type PortfolioMedia,
} from "@/components/PortfolioExperience";

export const dynamic = "force-static";

const MEDIA_EXTENSIONS = {
  videos: new Set([".mp4", ".webm", ".ogv", ".ogg"]),
  images: new Set([".jpg", ".jpeg", ".png", ".webp", ".avif", ".gif", ".svg"]),
  audio: new Set([".mp3", ".m4a", ".wav", ".ogg", ".aac", ".flac"]),
} satisfies Record<keyof PortfolioMedia, Set<string>>;

async function scanMediaDirectory(
  folder: keyof PortfolioMedia,
): Promise<MediaAsset[]> {
  const absoluteDirectory = path.join(process.cwd(), "public", folder);
  const supportedExtensions = MEDIA_EXTENSIONS[folder];
  const assets: MediaAsset[] = [];

  async function visit(directory: string, relativeDirectory = "") {
    let entries;

    try {
      entries = await readdir(directory, { withFileTypes: true });
    } catch {
      // A missing media folder is valid: the portfolio has built-in fallbacks.
      return;
    }

    for (const entry of entries) {
      const relativePath = relativeDirectory
        ? `${relativeDirectory}/${entry.name}`
        : entry.name;
      const absolutePath = path.join(directory, entry.name);

      if (entry.isDirectory()) {
        await visit(absolutePath, relativePath);
        continue;
      }

      if (!entry.isFile()) continue;

      const extension = path.extname(entry.name).toLowerCase();
      if (!supportedExtensions.has(extension)) continue;

      const encodedPath = relativePath
        .split("/")
        .map((segment) => encodeURIComponent(segment))
        .join("/");
      const title = path
        .basename(entry.name, extension)
        .replace(/[._-]+/g, " ")
        .replace(/\s+/g, " ")
        .trim();

      assets.push({
        name: entry.name,
        title: title || entry.name,
        src: `/${folder}/${encodedPath}`,
      });
    }
  }

  await visit(absoluteDirectory);

  return assets.sort((first, second) =>
    first.name.localeCompare(second.name, undefined, { numeric: true }),
  );
}

export default async function Home() {
  const [videos, images, audio] = await Promise.all([
    scanMediaDirectory("videos"),
    scanMediaDirectory("images"),
    scanMediaDirectory("audio"),
  ]);

  const media: PortfolioMedia = { videos, images, audio };

  return <PortfolioExperience media={media} />;
}
