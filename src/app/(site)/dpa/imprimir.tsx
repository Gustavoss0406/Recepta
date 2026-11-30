"use client";

export function BotaoImprimir() {
  return (
    <button type="button" onClick={() => window.print()} className="btn btn-secondary">
      Imprimir ou salvar em PDF
    </button>
  );
}
