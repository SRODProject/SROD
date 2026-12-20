import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { createAuthServerClient, createAuthServiceClient } from '@/server/auth/supabase';

async function login(formData: FormData) {
  'use server';
  const identifier = String(formData.get('identifier') ?? '').trim();
  const password = String(formData.get('password') ?? '');
  if (!identifier || password.length < 15 || password.length > 64) {
    redirect('/acesso/login?erro=credenciais');
  }

  try {
    const service = await createAuthServiceClient();
    const { data: resolved } = await service.rpc('resolve_login_identifier', {
      p_identifier: identifier,
    });
    const email =
      typeof resolved === 'string' ? resolved : identifier.includes('@') ? identifier : null;
    if (!email) {
      redirect('/acesso/login?erro=credenciais');
    }

    const supabase = await createAuthServerClient();
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    if (error || !data.user || !data.session) {
      redirect('/acesso/login?erro=credenciais');
    }

    const { data: sessionResult } = await supabase.rpc('begin_srod_session', {
      p_auth_identifier: data.user.id,
    });
    const sessionIdentifier =
      typeof sessionResult === 'object' && sessionResult !== null
        ? (sessionResult as { sessionIdentifier?: unknown }).sessionIdentifier
        : null;
    if (typeof sessionIdentifier === 'string') {
      (await cookies()).set('srod_session_id', sessionIdentifier, {
        httpOnly: true,
        sameSite: 'lax',
        secure: process.env.NODE_ENV === 'production',
        path: '/',
      });
    }
  } catch {
    redirect('/acesso/login?erro=indisponivel');
  }
  redirect('/');
}

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ erro?: string }>;
}) {
  const { erro } = await searchParams;
  const message =
    erro === 'credenciais'
      ? 'Identificador ou credencial inválidos.'
      : erro === 'indisponivel'
        ? 'O serviço de autenticação está indisponível.'
        : null;

  return (
    <main id="conteudo" className="foundation">
      <section className="foundation-card" aria-labelledby="login-title">
        <h1 id="login-title">Entrar no SROD</h1>
        {message ? <p role="alert">{message}</p> : null}
        <form action={login}>
          <label htmlFor="identifier">Nome de usuário ou e-mail</label>
          <input id="identifier" name="identifier" type="text" required autoComplete="username" />
          <label htmlFor="password">Senha</label>
          <input
            id="password"
            name="password"
            type="password"
            required
            minLength={15}
            maxLength={64}
            autoComplete="current-password"
          />
          <button type="submit">Entrar</button>
        </form>
        <a href="/acesso/recuperar-acesso">Recuperar acesso</a>
      </section>
    </main>
  );
}
