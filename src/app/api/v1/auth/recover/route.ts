import { NextResponse } from 'next/server';
import { z } from 'zod';
import { createAuthServerClient, createAuthServiceClient } from '@/server/auth/supabase';

const recoverSchema = z.object({ identifier: z.string().trim().min(1).max(320) });

export async function POST(request: Request) {
  const parsed = recoverSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json(
      { code: 'INVALID_INPUT', message: 'Identificador inválido.' },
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
    if (email) {
      const supabase = await createAuthServerClient();
      await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: process.env.SROD_AUTH_REDIRECT_URL || undefined,
      });
    }
  } catch {
    // Resposta genérica.
  }
  return NextResponse.json({
    kind: 'confirmed',
    message: 'Se o identificador estiver habilitado, uma orientação será enviada.',
  });
}
