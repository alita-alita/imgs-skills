import { NextResponse } from "next/server";

function decodeDisplayText(value: string) {
  return decodeURIComponent(value).replace(/\.(jpg|jpeg|png|webp|svg)$/i, "");
}

function buildSvg(projectId: string, versionAsset: string) {
  const safeProjectId = decodeDisplayText(projectId);
  const safeVersionAsset = decodeDisplayText(versionAsset);

  return `
    <svg width="1200" height="900" viewBox="0 0 1200 900" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="bg" x1="0" y1="0" x2="1200" y2="900" gradientUnits="userSpaceOnUse">
          <stop stop-color="#2f241d"/>
          <stop offset="0.55" stop-color="#19140f"/>
          <stop offset="1" stop-color="#0f0c0a"/>
        </linearGradient>
        <linearGradient id="panel" x1="168" y1="168" x2="1032" y2="732" gradientUnits="userSpaceOnUse">
          <stop stop-color="#f5d08f" stop-opacity="0.28"/>
          <stop offset="1" stop-color="#5eead4" stop-opacity="0.16"/>
        </linearGradient>
      </defs>
      <rect width="1200" height="900" rx="48" fill="url(#bg)"/>
      <rect x="88" y="88" width="1024" height="724" rx="40" fill="#171310" stroke="rgba(255,255,255,0.14)"/>
      <rect x="136" y="136" width="928" height="628" rx="36" fill="url(#panel)" stroke="rgba(255,255,255,0.10)"/>
      <text x="168" y="220" fill="#F1E7D8" font-size="28" font-family="Arial, sans-serif" letter-spacing="6">图辞 Demo Render</text>
      <text x="168" y="320" fill="#FFF8EE" font-size="68" font-family="Arial, sans-serif" font-weight="700">结果图占位预览</text>
      <text x="168" y="396" fill="#D8C7B3" font-size="30" font-family="Arial, sans-serif">当你还没上传真实结果图时，这里先用可预览占位图承接版本对比。</text>
      <rect x="168" y="472" width="864" height="168" rx="28" fill="rgba(10,10,10,0.32)" stroke="rgba(255,255,255,0.14)"/>
      <text x="208" y="538" fill="#F5D08F" font-size="24" font-family="Arial, sans-serif">项目 ID</text>
      <text x="208" y="584" fill="#FFF8EE" font-size="36" font-family="Arial, sans-serif">${safeProjectId}</text>
      <text x="208" y="652" fill="#5EEAD4" font-size="24" font-family="Arial, sans-serif">版本资源</text>
      <text x="208" y="698" fill="#FFF8EE" font-size="36" font-family="Arial, sans-serif">${safeVersionAsset}</text>
    </svg>
  `.trim();
}

export async function GET(
  _request: Request,
  context: { params: Promise<{ projectId: string; versionAsset: string }> }
) {
  const { projectId, versionAsset } = await context.params;

  return new NextResponse(buildSvg(projectId, versionAsset), {
    headers: {
      "Content-Type": "image/svg+xml; charset=utf-8",
      "Cache-Control": "no-store"
    }
  });
}
