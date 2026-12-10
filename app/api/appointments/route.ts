import { NextRequest, NextResponse } from 'next/server';

type InquiryType = 'appointment' | 'general';

interface AppointmentPayload {
  inquiryType?: InquiryType;
  fullName?: string;
  email?: string;
  phone?: string;
  service?: string;
  preferredDate?: string;
  preferredTime?: string;
  concern?: string;
  consent?: boolean;
}

const noStoreHeaders = {
  'Cache-Control': 'no-store',
};

export async function POST(request: NextRequest) {
  let body: AppointmentPayload;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: 'Invalid request payload.' },
      { status: 400, headers: noStoreHeaders }
    );
  }

  const inquiryType: InquiryType =
    body.inquiryType === 'general' ? 'general' : 'appointment';
  const fullName = typeof body.fullName === 'string' ? body.fullName.trim() : '';
  const email = typeof body.email === 'string' ? body.email.trim() : '';
  const phone = typeof body.phone === 'string' ? body.phone.trim() : '';
  const service =
    typeof body.service === 'string' && body.service.trim()
      ? body.service.trim()
      : 'Unsure / Help Me Choose';
  const preferredDate =
    typeof body.preferredDate === 'string' && body.preferredDate.trim()
      ? body.preferredDate.trim()
      : undefined;
  const preferredTime =
    typeof body.preferredTime === 'string' && body.preferredTime.trim()
      ? body.preferredTime.trim()
      : undefined;
  const concern =
    typeof body.concern === 'string' && body.concern.trim()
      ? body.concern.trim()
      : undefined;
  const consent = body.consent === true;

  if (!fullName || fullName.length > 120) {
    return NextResponse.json(
      { ok: false, error: 'Please provide your full name.' },
      { status: 400, headers: noStoreHeaders }
    );
  }

  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 160) {
    return NextResponse.json(
      { ok: false, error: 'Please provide a valid email address.' },
      { status: 400, headers: noStoreHeaders }
    );
  }

  const digitCount = phone.replace(/\D/g, '').length;
  if (!phone || digitCount < 7 || phone.length > 40) {
    return NextResponse.json(
      { ok: false, error: 'Please provide a valid phone number.' },
      { status: 400, headers: noStoreHeaders }
    );
  }

  if (inquiryType === 'general' && !concern) {
    return NextResponse.json(
      { ok: false, error: 'Please enter your question or message.' },
      { status: 400, headers: noStoreHeaders }
    );
  }

  if (!consent) {
    return NextResponse.json(
      { ok: false, error: 'Consent is required before submitting your request.' },
      { status: 400, headers: noStoreHeaders }
    );
  }

  const referenceId = `PK-${Math.floor(100000 + Math.random() * 900000)}`;

  return NextResponse.json(
    {
      ok: true,
      data: {
        referenceId,
        inquiryType,
        fullName,
        email,
        phone,
        service,
        preferredDate,
        preferredTime,
        receivedAt: new Date().toISOString(),
      },
    },
    { status: 201, headers: noStoreHeaders }
  );
}
