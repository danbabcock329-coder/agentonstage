export type DownloadRelease = {
  zip: string;
  version: string;
  size: string;
  sha256: string;
};

export function isReleaseReady(release: DownloadRelease): boolean {
  return Boolean(release.version && release.size && release.sha256);
}
