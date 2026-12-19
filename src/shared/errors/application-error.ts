/** Falhas seguras; detalhes técnicos não devem ser expostos ao cliente. */
export class ApplicationError extends Error {
  constructor(
    public readonly code:
      'INVALID_INPUT' | 'UNAUTHORIZED' | 'FORBIDDEN' | 'CONFLICT' | 'UNAVAILABLE',
  ) {
    super('Não foi possível concluir a solicitação.');
    this.name = 'ApplicationError';
  }
}
