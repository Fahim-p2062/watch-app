import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const data = await request.json();
    
    // In a real application, you would save this data to a database (e.g. SQLite via Prisma)
    console.log("New appointment request received:", data);
    
    return NextResponse.json({ success: true, message: "Appointment requested successfully." }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ success: false, message: "Failed to process request." }, { status: 500 });
  }
}
