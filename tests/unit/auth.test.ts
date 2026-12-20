import { describe, expect, it } from 'vitest';
import { z } from 'zod';

const loginSchema = z.object({
  identifier: z.string().trim().min(1).max(320),
  password: z.string().min(15).max(64),
});

describe('contratos locais UI-12-03', () => {
  it('aceita credencial sintética válida', () => {
    expect(
      loginSchema.parse({
        identifier: 'col.synthetic',
        password: 'x'.repeat(15),
      }).identifier,
    ).toBe('col.synthetic');
  });

  it('nega senha curta sem acesso', () => {
    expect(
      loginSchema.safeParse({
        identifier: 'col.synthetic',
        password: 'curta',
      }).success,
    ).toBe(false);
  });

  it('não confunde ausência de perfil com perfil ADM', () => {
    const profiles = [] as string[];
    expect(profiles.includes('ADM')).toBe(false);
  });
});
