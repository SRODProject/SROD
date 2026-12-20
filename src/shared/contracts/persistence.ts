import { z } from 'zod';

export const positiveIdSchema = z
  .string()
  .regex(/^[1-9][0-9]*$/, 'Identificador decimal positivo inválido.');

export const operationIdSchema = z.uuid();
export const correlationIdSchema = z.uuid();

export const safeErrorSchema = z.object({
  code: z.string(),
  message: z.string(),
  correlationId: correlationIdSchema,
});

export const persistenceCommandSchema = z.object({
  operationId: operationIdSchema,
  expectedRevision: positiveIdSchema.optional(),
  input: z.record(z.string(), z.unknown()),
});

export const confirmedResultSchema = z.object({
  kind: z.literal('confirmed'),
  operationId: operationIdSchema,
  data: z.object({
    eventId: positiveIdSchema,
    auditId: positiveIdSchema,
    outboxDestinations: z.array(z.string()),
  }),
  eventIds: z.array(positiveIdSchema),
});

export const unknownResultSchema = z.object({
  kind: z.literal('unknown'),
  operationId: operationIdSchema,
  error: safeErrorSchema,
});

export const persistenceResultSchema = z.discriminatedUnion('kind', [
  confirmedResultSchema,
  z.object({
    kind: z.literal('rejected'),
    operationId: operationIdSchema,
    error: safeErrorSchema,
  }),
  unknownResultSchema,
]);

export type PersistenceCommand = z.infer<typeof persistenceCommandSchema>;
export type PersistenceResult = z.infer<typeof persistenceResultSchema>;
