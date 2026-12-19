import { describe, expect, it } from 'vitest';
import { ApplicationError } from '../../src/shared/errors/application-error';

describe('fundação UI-12-01', () => {
  it('não expõe detalhes técnicos em erro seguro', () => {
    const error = new ApplicationError('UNAVAILABLE');
    expect(error.code).toBe('UNAVAILABLE');
    expect(error.message).not.toContain('SUPABASE_SERVICE_ROLE_KEY');
  });
});
