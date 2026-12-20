import 'server-only';
import { createAuthServerClient } from './supabase';

export async function getAuthenticatedSession() {
  const supabase = await createAuthServerClient();
  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();
  if (error || !user) {
    return null;
  }

  const { data: state, error: stateError } = await supabase.rpc('get_srod_session_state');
  if (stateError) {
    return null;
  }
  return { user, state };
}
