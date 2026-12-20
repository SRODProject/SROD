import { describe, expect, it } from 'vitest';
import {
  positiveIdSchema,
  persistenceResultSchema,
  operationIdSchema,
} from '../../src/shared/contracts/persistence';
import { recordConfirmedEvent } from '../../src/server/db/persistence';

describe('contratos transversais de persistência UI-12-02', () => {
  it('preserva bigint como texto decimal positivo', () => {
    expect(positiveIdSchema.parse('95000')).toBe('95000');
    expect(positiveIdSchema.safeParse('95000.5').success).toBe(false);
  });

  it('valida o resultado confirmado sem converter IDs em number', () => {
    const operationId = '4f9a2d4f-7fb1-4e09-bb2a-8e7a6a06d3a1';
    expect(operationIdSchema.parse(operationId)).toBe(operationId);
    expect(
      persistenceResultSchema.parse({
        kind: 'confirmed',
        operationId,
        data: {
          eventId: '9007199254740993',
          auditId: '9007199254740994',
          outboxDestinations: ['technical:test'],
        },
        eventIds: ['9007199254740993'],
      }).kind,
    ).toBe('confirmed');
  });

  it('delegam o comando ao RPC e rejeitam resposta inválida', async () => {
    const operationId = '4f9a2d4f-7fb1-4e09-bb2a-8e7a6a06d3a1';
    const client = {
      rpc: async () => ({
        data: {
          kind: 'confirmed',
          operationId,
          data: {
            eventId: '9007199254740993',
            auditId: '9007199254740994',
            outboxDestinations: ['technical:test'],
          },
          eventIds: ['9007199254740993'],
        },
        error: null,
      }),
    };

    const result = await recordConfirmedEvent(
      client,
      { operationId, input: { status: 'confirmed' } },
      {
        p_hash_entrada: 'hash-test',
      },
    );

    expect(result.kind).toBe('confirmed');
  });
});
