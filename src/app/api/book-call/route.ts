/**
 * POST /api/book-call — lead capture for the "Book a 15-min call" CTA
 * (WS-4 §9.2).
 *
 * Writes the lead to Supabase (the SAME project as the portal, WS-5) via the
 * REST API when SUPABASE_URL + SUPABASE_SERVICE_ROLE_KEY are set. If they are
 * not set the route logs the lead server-side and still returns success — a
 * safe no-op for local development. No extra dependency is needed; we call
 * the Supabase REST endpoint directly.
 *
 * Expected Supabase table (create in the portal's Supabase project):
 *
 *   create table public.marketing_leads (
 *     id            uuid primary key default gen_random_uuid(),
 *     created_at    timestamptz not null default now(),
 *     name          text,
 *     email         text,
 *     phone         text,
 *     dealership    text,
 *     dealer_type   text,
 *     message       text,
 *     signup_vertical text,
 *     signup_source   text,
 *     campaign      jsonb
 *   );
 */

import { NextRequest, NextResponse } from 'next/server';

export const runtime = 'nodejs';

interface LeadPayload {
  name?: string;
  email?: string;
  phone?: string;
  dealership?: string;
  dealerType?: string;
  message?: string;
  signup_vertical?: string;
  signup_source?: string;
  campaign?: Record<string, string>;
}

function isEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export async function POST(req: NextRequest) {
  let body: LeadPayload;
  try {
    body = (await req.json()) as LeadPayload;
  } catch {
    return NextResponse.json({ error: 'Invalid JSON.' }, { status: 400 });
  }

  // Minimal server-side validation.
  const name = (body.name || '').trim();
  const email = (body.email || '').trim();
  const dealership = (body.dealership || '').trim();

  if (!name || !email || !dealership) {
    return NextResponse.json(
      { error: 'Name, email, and dealership are required.' },
      { status: 422 }
    );
  }
  if (!isEmail(email)) {
    return NextResponse.json(
      { error: 'Please provide a valid email address.' },
      { status: 422 }
    );
  }

  const row = {
    name,
    email,
    phone: (body.phone || '').trim() || null,
    dealership,
    dealer_type: (body.dealerType || '').trim() || null,
    message: (body.message || '').trim() || null,
    signup_vertical: body.signup_vertical || 'general',
    signup_source: body.signup_source || 'book-a-call',
    campaign: body.campaign || {},
  };

  const supabaseUrl = process.env.SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  // No-op fallback: log and succeed so local dev and previews work without
  // Supabase configured.
  if (!supabaseUrl || !serviceKey) {
    // eslint-disable-next-line no-console
    console.info('[book-call] Supabase not configured — lead logged only:', row);
    return NextResponse.json({ ok: true, persisted: false });
  }

  try {
    const res = await fetch(
      `${supabaseUrl.replace(/\/$/, '')}/rest/v1/marketing_leads`,
      {
        method: 'POST',
        headers: {
          apikey: serviceKey,
          Authorization: `Bearer ${serviceKey}`,
          'Content-Type': 'application/json',
          Prefer: 'return=minimal',
        },
        body: JSON.stringify(row),
      }
    );

    if (!res.ok) {
      const detail = await res.text();
      // eslint-disable-next-line no-console
      console.error('[book-call] Supabase insert failed:', res.status, detail);
      return NextResponse.json(
        { error: 'Could not save your request. Please try again.' },
        { status: 502 }
      );
    }

    return NextResponse.json({ ok: true, persisted: true });
  } catch (err) {
    // eslint-disable-next-line no-console
    console.error('[book-call] Supabase request error:', err);
    return NextResponse.json(
      { error: 'Could not save your request. Please try again.' },
      { status: 502 }
    );
  }
}
