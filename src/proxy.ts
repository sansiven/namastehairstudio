import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// Sends every page to /coming-soon until launch.
// To go live, set SITE_LIVE=true in the environment (or delete this file).
export function proxy(request: NextRequest) {
  if (process.env.SITE_LIVE === "true") return NextResponse.next();
  return NextResponse.redirect(new URL("/coming-soon", request.url));
}

export const config = {
  // Skip the coming-soon page itself, Next.js internals, and static files
  // (logo, favicon, robots, sitemap) so the page can load its assets.
  matcher: [
    "/((?!coming-soon|_next/|favicon\\.ico|robots\\.txt|sitemap\\.xml|.*\\.(?:jpe?g|png|svg|webp|ico|gif)$).*)",
  ],
};
