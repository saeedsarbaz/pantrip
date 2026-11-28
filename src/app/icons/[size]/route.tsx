import { renderAppIcon } from "@/lib/appIcon";

// PNG icons for the web app manifest: /icons/192 and /icons/512 (generated at build time).
const SIZES = ["192", "512"];

export function generateStaticParams() {
  return SIZES.map((size) => ({ size }));
}

export async function GET(_request: Request, { params }: RouteContext<"/icons/[size]">) {
  const { size } = await params;
  if (!SIZES.includes(size)) return new Response("Not found", { status: 404 });
  return renderAppIcon(Number(size));
}
