import React, { useEffect } from 'react';
import { ArrowDown, ArrowUp, HelpCircle, X } from 'lucide-react';
import { soundEngine } from '../utils/audio';

interface RulesModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const RulesModal: React.FC<RulesModalProps> = ({ isOpen, onClose }) => {
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="ow-modal-backdrop" onClick={onClose} role="dialog" aria-modal="true">
      <div className="ow-modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="ow-modal-header">
          <div className="ow-modal-title-group">
            <HelpCircle size={22} className="text-ow-orange" />
            <h2>Briefing Tático — Como Jogar</h2>
          </div>
          <button
            type="button"
            className="ow-modal-close"
            onClick={() => {
              soundEngine.playSelect();
              onClose();
            }}
            aria-label="Fechar"
          >
            <X size={20} />
          </button>
        </div>

        <div className="ow-modal-body">
          <p className="rules-intro">
            Descubra o herói secreto de <strong>Overwatch 2</strong> a cada dia! Todos os jogadores
            enfrentam exatamente os mesmos desafios no <strong>Modo Diário</strong>, ou podem treinar
            sem limites no <strong>Modo Infinito</strong>.
          </p>

          <section className="rules-section">
            <h3>Cores de Comparação (Modo Clássico)</h3>
            <div className="rules-badges-grid">
              <div className="rules-badge-item exact">
                <span className="rules-swatch exact">🟩</span>
                <div>
                  <strong>Verde (Exato)</strong>
                  <p>O atributo coincide perfeitamente com o herói secreto.</p>
                </div>
              </div>
              <div className="rules-badge-item partial">
                <span className="rules-swatch partial">🟧</span>
                <div>
                  <strong>Laranja (Parcial)</strong>
                  <p>Pelo menos uma Arma ou Afiliação coincide, mas não todas.</p>
                </div>
              </div>
              <div className="rules-badge-item wrong">
                <span className="rules-swatch wrong">🟥</span>
                <div>
                  <strong>Vermelho (Incorreto)</strong>
                  <p>Nenhuma correspondência naquele atributo.</p>
                </div>
              </div>
            </div>
          </section>

          <section className="rules-section">
            <h3>Setas Numéricas e Cronológicas</h3>
            <div className="rules-arrows-row">
              <div className="rules-arrow-box">
                <ArrowUp size={18} />
                <span>
                  O herói secreto possui <strong>MAIS Vida Base</strong> ou foi lançado{' '}
                  <strong>DEPOIS</strong>.
                </span>
              </div>
              <div className="rules-arrow-box">
                <ArrowDown size={18} />
                <span>
                  O herói secreto possui <strong>MENOS Vida Base</strong> ou foi lançado{' '}
                  <strong>ANTES</strong>.
                </span>
              </div>
            </div>
          </section>

          <section className="rules-section">
            <h3>Os 5 Modos de Jogo</h3>
            <ul className="rules-mode-list">
              <li>
                <strong>Clássico:</strong> Comparação coluna a coluna (Gênero, Função, Arma, Vida
                Base 5v5, Espécie, Afiliação, Origem e Ano). Dicas liberam após 4 e 7 erros.
              </li>
              <li>
                <strong>Citação:</strong> Acervo em português (PT-BR) com falas de Supremas,
                Galeria, Eventos Comemorativos e Passe/Loja.
              </li>
              <li>
                <strong>Habilidade:</strong> Reconheça o ícone girado/monocromático e jogue o bônus
                de Nome + Tecla padrão ao acertar o herói.
              </li>
              <li>
                <strong>Skins:</strong> Descubra o herói pelo detalhe aproximado da Skin e depois
                digite o <strong>nome exato da Skin</strong> (com feedback de Raridade e Evento) para
                vencer a rodada!
              </li>
              <li>
                <strong>Mapa:</strong> Descubra em qual dos 46 mapas de Overwatch você está apenas
                pelo ponto capturado na imagem (sem dicas).
              </li>
            </ul>
          </section>

          <section className="rules-note">
            <strong>Convenções de Lore & Jogo:</strong> A Vida Base reflete os valores oficiais da
            Fila por Função 5v5 de Overwatch 2 (passe o mouse na célula de HP para ver Vida,
            Armadura e Escudos). Ômnicos com identidade de gênero canônica (ex: Zenyatta, Orisa,
            Echo, Ramattra) usam seu gênero de lore; autômatos neutros (Bastion) usam{' '}
            <em>Nenhum/Ômnico</em> e Venture usa <em>Não-Binário</em>.
          </section>
        </div>
      </div>
    </div>
  );
};
