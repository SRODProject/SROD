import 'server-only';
import { createClient } from '@supabase/supabase-js';
import {
  persistenceCommandSchema,
  persistenceResultSchema,
  type PersistenceCommand,
  type PersistenceResult,
} from '@/shared/contracts/persistence';

export interface PersistenceRpcClient {
  rpc(
    method: string,
    parameters: Record<string, unknown>,
  ): Promise<{ data: unknown; error: unknown }>;
}

export function createPersistenceClient(url: string, serviceRoleKey: string): PersistenceRpcClient {
  const client = createClient(url, serviceRoleKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
  return {
    rpc: async (method, parameters) => {
      const { data, error } = await client.rpc(method, parameters);
      return { data, error };
    },
  };
}

export async function recordConfirmedEvent(
  client: PersistenceRpcClient,
  command: PersistenceCommand,
  parameters: Record<string, unknown>,
): Promise<PersistenceResult> {
  const parsedCommand = persistenceCommandSchema.parse(command);
  const { data, error } = await client.rpc('record_confirmed_event', {
    p_operation_id: parsedCommand.operationId,
    ...parameters,
  });
  if (error) {
    throw new Error('SROD_PERSISTENCE_RPC_FAILURE');
  }
  return persistenceResultSchema.parse(data);
}
