/* Direct, in-place downloads.
 * GitHub Releases answers with `Content-Disposition: attachment`,
 * so creating a hidden anchor and clicking it starts the browser's
 * native download while the visitor stays exactly where they are —
 * no redirect to a GitHub web page, ever.
 */

export function triggerDirectDownload(url: string): void {
  if (typeof document === "undefined") return;
  const a = document.createElement("a");
  a.href = url;
  a.download = "";
  a.rel = "noopener";
  a.style.display = "none";
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
}
