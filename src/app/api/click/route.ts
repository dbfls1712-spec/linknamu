import { NextResponse } from "next/server";
import { profile } from "@/data/profile";
import { getDb } from "@/lib/mongodb";

// 링크 클릭 1회를 기록한다. linkId는 등록된 링크 목록에 있는 값만 허용한다.
export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "잘못된 요청입니다." }, { status: 400 });
  }

  const linkId =
    typeof body === "object" && body !== null && "linkId" in body
      ? (body as { linkId: unknown }).linkId
      : undefined;

  if (typeof linkId !== "string" || !profile.links.some((l) => l.id === linkId)) {
    return NextResponse.json({ error: "알 수 없는 링크입니다." }, { status: 400 });
  }

  try {
    const db = await getDb();
    await db
      .collection("link_clicks")
      .updateOne(
        { linkId },
        { $inc: { count: 1 }, $set: { updatedAt: new Date() } },
        { upsert: true },
      );
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("클릭 기록 실패:", error);
    return NextResponse.json({ error: "클릭을 기록하지 못했습니다." }, { status: 500 });
  }
}
