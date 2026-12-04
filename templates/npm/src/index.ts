/**
 * Ponto de entrada do pacote.
 *
 * Regra: tudo que é exportado aqui é API pública e precisa de teste.
 */

export interface Opcoes {
  /** Exemplo de opção. */
  readonly exemplo?: string;
}

/**
 * Descreva o que a função faz em uma frase.
 *
 * @example
 * ```ts
 * import { principal } from "NOME-DO-PACOTE";
 * principal({ exemplo: "ok" });
 * ```
 */
export function principal(opcoes: Opcoes = {}): string {
  return opcoes.exemplo ?? "ok";
}
