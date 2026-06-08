import { NextResponse } from "next/server";

let notices = [];

export async function GET() {
  return NextResponse.json(notices);
}

export async function POST(request) {
  const notice = await request.json();
  notices.push(notice);

  return NextResponse.json(notice, { status: 201 });
}