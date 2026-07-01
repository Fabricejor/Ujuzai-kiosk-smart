/**
 * Creates an object URL for a PDF Blob to be used in previews.
 */
export function createPreviewUrl(blob: Blob): string {
  return URL.createObjectURL(blob);
}

/**
 * Revokes an object URL to free browser memory resources.
 */
export function revokePreviewUrl(url: string): void {
  if (url && url.startsWith('blob:')) {
    URL.revokeObjectURL(url);
  }
}
export default createPreviewUrl;
