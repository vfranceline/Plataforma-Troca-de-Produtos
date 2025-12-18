import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root' // 🔥 global para toda a aplicação
})
export class AvaliacaoStateService {

  // Guarda o estado por id da proposta
  private avaliacoes = new Map<number, boolean>();

  /**
   * Define se a proposta já foi avaliada
   */
  setJaAvaliada(idProposta: number, jaAvaliada: boolean): void {
    this.avaliacoes.set(idProposta, jaAvaliada);
  }

  /**
   * Verifica se a proposta já foi avaliada
   */
  isJaAvaliada(idProposta: number): boolean {
    return this.avaliacoes.get(idProposta) ?? false;
  }

  /**
   * Remove o estado de uma proposta (opcional)
   */
  clear(idProposta: number): void {
    this.avaliacoes.delete(idProposta);
  }

  /**
   * Limpa tudo (ex: logout)
   */
  clearAll(): void {
    this.avaliacoes.clear();
  }
}
