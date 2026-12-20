import { NextResponse } from 'next/server';
import { createAuthServerClient } from '@/server/auth/supabase';

export async function POST(request: Request) {
  const supabase = await createAuthServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (user) {
    const sessionIdentifier =
      new URL(request.url).searchParams.get('session') ||
      request.headers.get('cookie')?.match(/(?:^|;\s*)srod_session_id=([^;]+)/)?.[1];
    await supabase.rpc('revoke_srod_session', {
      p_session_identifier: sessionIdentifier || user.id,
    });
  }
  await supabase.auth.signOut();
  const response = NextResponse.json({ kind: 'confirmed' });
  response.cookies.set('srod_session_id', '', {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    maxAge: 0,
  });
  return response;
}
