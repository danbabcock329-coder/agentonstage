import { isReleaseReady, type DownloadRelease } from "@/lib/download-release";

export function DownloadHeroAction({
  release,
  readyLabel,
}: {
  release: DownloadRelease;
  readyLabel: string;
}) {
  if (!isReleaseReady(release)) {
    return (
      <span className="ghost is-soon" aria-disabled="true">
        Download coming soon
      </span>
    );
  }
  return (
    <a className="ghost" href={release.zip} download>
      {readyLabel} {release.version} (.zip)
    </a>
  );
}

export function DownloadReleaseMeta({ release }: { release: DownloadRelease }) {
  if (!isReleaseReady(release)) return null;
  return (
    <p style={{ marginTop: "0.8rem", fontSize: "0.85rem", overflowWrap: "anywhere" }}>
      {release.size}
      <br />
      SHA-256: <code>{release.sha256}</code>
    </p>
  );
}

export function DownloadVerify({
  release,
  fileName,
}: {
  release: DownloadRelease;
  fileName: string;
}) {
  if (!isReleaseReady(release)) {
    return (
      <p>
        The zip, file size and SHA-256 checksum will be published here when the release is ready.
      </p>
    );
  }
  return (
    <p style={{ overflowWrap: "anywhere" }}>
      Verify your download with <code>sha256sum {fileName}</code> (or{" "}
      <code>Get-FileHash .\\{fileName}</code> in PowerShell). It should match:
      <br />
      <code>{release.sha256}</code>
    </p>
  );
}
