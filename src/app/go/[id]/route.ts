import { after, type NextRequest } from "next/server";
import { links } from "@/data/profile";
import { recordClick } from "@/lib/clicks";

export async function GET(
  request: NextRequest,
  { params }: RouteContext<"/go/[id]">,
) {
  const { id } = await params;
  const link = links.find((item) => item.id === id);
  if (!link) {
    return new Response("존재하지 않는 링크입니다.", { status: 404 });
  }

  // HEAD 요청(링크 미리보기 등)은 클릭으로 세지 않습니다.
  if (request.method === "GET") {
    after(() => recordClick(link.id));
  }

  // 브라우저가 이동 결과를 캐시하면 다음 클릭이 집계되지 않습니다.
  return new Response(null, {
    status: 307,
    headers: { Location: link.url, "Cache-Control": "no-store" },
  });
}
