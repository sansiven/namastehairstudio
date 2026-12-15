import { revalidateTag } from "next/cache";
import { NextResponse, type NextRequest } from "next/server";

// Sanity calls this when something is published.
export async function POST(request: NextRequest) {
  const secret = request.headers.get("x-webhook-secret");
  if (!secret || secret !== process.env.SANITY_WEBHOOK_SECRET) {
    return NextResponse.json({ message: "Not allowed" }, { status: 401 });
  }

  // The webhook body will include the document type, e.g. "faq".
  const { _type } = await request.json();
  if (typeof _type !== "string") {
    return NextResponse.json({ message: "Missing type" }, { status: 400 });
  }

  revalidateTag(_type, { expire: 0 });
  return NextResponse.json({ revalidated: _type });
}
