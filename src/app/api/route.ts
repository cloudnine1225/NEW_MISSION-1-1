import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export async function GET() {
  return NextResponse.json(
    {
      status: "ok",
      service: "Moodmap",
      message: "Moodmap 서버가 정상적으로 작동하고 있습니다.",
      timestamp: new Date().toISOString(),
    },
    { status: 200 }
  );
}
