import { NextResponse } from "next/server";
import { getServices } from "@/lib/actions/services";

export async function GET() {
  try {
    const services = await getServices(true);
    return NextResponse.json(services);
  } catch {
    return NextResponse.json({ error: "Failed to fetch services" }, { status: 500 });
  }
}
