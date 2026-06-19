import { NextResponse } from "next/server";
import { createInquiry } from "@/lib/actions/inquiries";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const result = await createInquiry(body);

    if (result.error) {
      return NextResponse.json({ error: result.error }, { status: 400 });
    }

    return NextResponse.json({ success: true, id: result.id });
  } catch {
    return NextResponse.json({ error: "Failed to submit inquiry" }, { status: 500 });
  }
}
