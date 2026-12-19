/** Estado técnico da fundação, sem dados reais, login ou simulação de operação. */
export function FoundationStatus() {
  return (
    <section className="foundation-card" aria-labelledby="foundation-title">
      <div className="foundation-overline">
        Sistema de Rastreabilidade Operacional de Documentos
      </div>
      <h1 id="foundation-title">Fundação da aplicação</h1>
      <p>
        Estrutura inicial do SROD. Os módulos operacionais serão disponibilizados nas unidades de
        implementação correspondentes.
      </p>
      <p className="foundation-note">
        Ambiente técnico inicial — não habilitado para operação institucional.
      </p>
    </section>
  );
}
