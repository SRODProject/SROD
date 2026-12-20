import { NextResponse } from 'next/server';
import { z } from 'zod';
import { createAuthServerClient, createAuthServiceClient } from '@/server/auth/supabase';

const loginSchema = z.object({
  identifier: z.string().trim().min(1).max(320),
  password: z.string().min(15).max(64),
});

export async function POST(request: Request) {
  const parsed = loginSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json(
      { code: 'INVALID_INPUT', message: 'Identificador ou credencial inválidos.' },
      { status: 400 },
    );
  }

  try {
    const service = await createAuthServiceClient();
    const { data: resolved } = await service.rpc('resolve_login_identifier', {
      p_identifier: parsed.data.identifier,
    });
    const email =
      typeof resolved === 'string'
        ? resolved
        : parsed.data.identifier.includes('@')
          ? parsed.data.identifier
          : null;
    if (!email) {
      return NextResponse.json(
        { code: 'UNAUTHORIZED', message: 'Identificador ou credencial inválidos.' },
        { status: 401 },
      );
    }

    const supabase = await createAuthServerClient();
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password: parsed.data.password,
    });
    if (error || !data.user || !data.session) {
      return NextResponse.json(
        { code: 'UNAUTHORIZED', message: 'Identificador ou credencial inválidos.' },
        { status: 401 },
      );
    }
    const { data: sessionResult, error: sessionError } = await supabase.rpc('begin_srod_session', {
      p_auth_identifier: data.user.id,
    });
    if (sessionError) {
      await supabase.auth.signOut();
      return NextResponse.json(
        { code: 'UNAUTHORIZED', message: 'A conta não está habilitada.' },
        { status: 403 },
      );
    }
    const response = NextResponse.json({ kind: 'confirmed', accountId: data.user.id });
    const sessionIdentifier =
      typeof sessionResult === 'object' && sessionResult !== null
        ? (sessionResult as { sessionIdentifier?: unknown }).sessionIdentifier
        : null;
    if (typeof sessionIdentifier === 'string') {
      response.cookies.set('srod_session_id', sessionIdentifier, {
        httpOnly: true,
        sameSite: 'lax',
        secure: process.env.NODE_ENV === 'production',
        path: '/',
      });
    }
    return response;
  } catch {
    return NextResponse.json(
      { code: 'UNAVAILABLE', message: 'O serviço de autenticação está indisponível.' },
      { status: 503 },
    );
  }
}
