import { NextResponse } from 'next/server';
import { createAuthServerClient } from '@/server/auth/supabase';

export async function POST() {
  const supabase = await createAuthServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (user) {
    await supabase.rpc('revoke_srod_session', {
      p_session_identifier: user.id,
    });
  }
  await supabase.auth.signOut();
  return NextResponse.json({ kind: 'confirmed' });
}
