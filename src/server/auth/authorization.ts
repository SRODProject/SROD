import 'server-only';
import { createAuthServerClient } from './supabase';

export async function resolvePermission(
  permissionCode: string,
  sectorId?: bigint,
  etapaId?: bigint,
) {
  const supabase = await createAuthServerClient();
  const { data, error } = await supabase.rpc('resolve_srod_permission', {
    p_permission_code: permissionCode,
    p_sector_id: sectorId?.toString() ?? null,
    p_etapa_id: etapaId?.toString() ?? null,
  });
  if (error) {
    return false;
  }
  return data === true;
}
