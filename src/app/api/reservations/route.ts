import { NextResponse } from "next/server";

interface ReservationPayload {
  name?: string;
  email?: string;
  guests?: number;
  date?: string;
  time?: string;
  notes?: string;
  preOrder?: Array<{ slug: string; name: string; qty: number }>;
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ReservationPayload;
    const name = body.name?.trim() || "";
    const email = body.email?.trim() || "";
    const guests = Number(body.guests || 0);
    const date = body.date?.trim() || "";
    const time = body.time?.trim() || "";

    if (name.length < 2) {
      return NextResponse.json({ error: "Please enter a valid name." }, { status: 400 });
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
    }
    if (guests < 1 || guests > 8) {
      return NextResponse.json({ error: "Party size must be between 1 and 8." }, { status: 400 });
    }
    if (!date || !time) {
      return NextResponse.json({ error: "Please choose a date and seating time." }, { status: 400 });
    }

    const confirmationId = `TSK-${Math.random().toString(36).slice(2, 7).toUpperCase()}`;

    return NextResponse.json(
      {
        confirmationId,
        name,
        email,
        guests,
        date,
        time,
        preOrderCount: Array.isArray(body.preOrder) ? body.preOrder.length : 0,
        status: "confirmed",
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json({ error: "Invalid request payload." }, { status: 400 });
  }
}
