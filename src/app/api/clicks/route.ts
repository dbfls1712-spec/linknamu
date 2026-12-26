import { NextResponse } from "next/server";
import { profile } from "@/data/profile";
import { getDb } from "@/lib/mongodb";

// 빌드 시점에 고정되지 않고 요청마다 최신 클릭 수를 읽도록 한다.
export const dynamic = "force-dynamic";

type ClickDoc = { linkId: string; count: number };

// 등록된 모든 링크의 현재 클릭 수를 한 번에 돌려준다. 기록이 없는 링크는 0이다.
export async function GET() {
  const ids = profile.links.map((l) => l.id);

  try {
    const db = await getDb();
    const docs = await db
      .collection<ClickDoc>("link_clicks")
      .find({ linkId: { $in: ids } })
      .toArray();

    const counts: Record<string, number> = Object.fromEntries(ids.map((id) => [id, 0]));
    for (const doc of docs) {
      counts[doc.linkId] = doc.count;
    }

    return NextResponse.json({ counts });
  } catch (error) {
    console.error("클릭 수 조회 실패:", error);
    return NextResponse.json({ error: "클릭 수를 불러오지 못했습니다." }, { status: 500 });
  }
}
