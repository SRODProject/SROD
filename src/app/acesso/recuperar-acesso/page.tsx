import { createAuthServerClient, createAuthServiceClient } from '@/server/auth/supabase';

async function recover(formData: FormData) {
  'use server';
  const identifier = String(formData.get('identifier') ?? '').trim();
  if (!identifier) return;

  try {
    const service = await createAuthServiceClient();
    const { data: resolved } = await service.rpc('resolve_login_identifier', {
      p_identifier: identifier,
    });
    const email =
      typeof resolved === 'string' ? resolved : identifier.includes('@') ? identifier : null;
    if (email) {
      const supabase = await createAuthServerClient();
      await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: process.env.SROD_AUTH_REDIRECT_URL || undefined,
      });
    }
  } catch {
    // Não revelar existência de conta nem falha de entrega.
  }
}

export default function RecoverAccessPage() {
  return (
    <main id="conteudo" className="foundation">
      <section className="foundation-card" aria-labelledby="recover-title">
        <h1 id="recover-title">Recuperar acesso</h1>
        <p>Se o identificador estiver habilitado, uma orientação de recuperação será enviada.</p>
        <form action={recover}>
          <label htmlFor="identifier">Nome de usuário ou e-mail</label>
          <input id="identifier" name="identifier" type="text" required autoComplete="username" />
          <button type="submit">Solicitar recuperação</button>
        </form>
      </section>
    </main>
  );
}
