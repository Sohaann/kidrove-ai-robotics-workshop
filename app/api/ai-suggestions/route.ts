import { NextResponse } from "next/server";

export async function POST() {
  return NextResponse.json({
    confidence: 94,
    suggestions: [
      "Move Grade 10 Chemistry Lab to Thursday period 5 so Lab A is not double-booked.",
      "Reduce Prof. Meera's Tuesday load from 7 to 5 periods by swapping one Mathematics block.",
      "Place difficult theory subjects before lunch on Monday, Wednesday, and Friday for better retention.",
      "Assign substitute coverage for Mr. Rahul during the emergency leave window."
    ],
    openAIReady: true
  });
}
