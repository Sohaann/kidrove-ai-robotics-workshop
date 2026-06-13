import { NextResponse } from "next/server";

type EnquiryPayload = {
  name?: string;
  email?: string;
  phone?: string;
  workshop?: string;
};

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phonePattern = /^[0-9+\-\s()]{7,20}$/;

function clean(value: unknown) {
  return typeof value === "string" ? value.trim() : "";
}

export async function POST(request: Request) {
  let payload: EnquiryPayload;

  try {
    payload = (await request.json()) as EnquiryPayload;
  } catch {
    return NextResponse.json({ success: false, message: "Invalid JSON body." }, { status: 400 });
  }

  const name = clean(payload.name);
  const email = clean(payload.email).toLowerCase();
  const phone = clean(payload.phone);
  const workshop = clean(payload.workshop) || "AI & Robotics Summer Workshop";
  const errors: Record<string, string> = {};

  if (!name) errors.name = "Name is required.";
  if (!email) errors.email = "Email is required.";
  if (email && !emailPattern.test(email)) errors.email = "Enter a valid email address.";
  if (!phone) errors.phone = "Phone number is required.";
  if (phone && !phonePattern.test(phone)) errors.phone = "Enter a valid phone number.";

  if (Object.keys(errors).length > 0) {
    return NextResponse.json({ success: false, message: "Please complete all required fields.", errors }, { status: 400 });
  }

  const enquiry = {
    id: `enq_${Date.now()}`,
    name,
    email,
    phone,
    workshop,
    receivedAt: new Date().toISOString()
  };

  return NextResponse.json({
    success: true,
    message: "Thanks! Your enquiry has been received. Our team will contact you soon.",
    enquiry
  });
}
