export function toPreviewSrc(src: string) {
  const value = src.trim();

  if (value.length === 0) {
    return "";
  }

  if (value.startsWith("data:") || value.startsWith("blob:") || value.startsWith("/")) {
    return value;
  }

  if (value.startsWith("http://") || value.startsWith("https://")) {
    return `/api/asset-preview?url=${encodeURIComponent(value)}`;
  }

  return value;
}
