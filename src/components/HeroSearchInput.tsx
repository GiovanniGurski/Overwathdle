import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ChevronDown, ChevronRight, Search, X } from 'lucide-react';
import { OverwatchHero } from '../types';
import { soundEngine } from '../utils/audio';
import { HeroAvatar } from './HeroAvatar';
import { RoleEmblem } from './RoleEmblem';

interface HeroSearchInputProps {
  heroes: OverwatchHero[];
  excludedHeroIds: string[];
  onSelectHero: (hero: OverwatchHero) => void;
  disabled?: boolean;
  placeholder?: string;
}

function normalizeSearch(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

export const HeroSearchInput: React.FC<HeroSearchInputProps> = ({
  heroes,
  excludedHeroIds,
  onSelectHero,
  disabled = false,
  placeholder = 'Digite ou clique para escolher um herói (ex: Tracer, Lúcio, Soldado: 76)...',
}) => {
  const [query, setQuery] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [highlightedIndex, setHighlightedIndex] = useState(0);

  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLUListElement>(null);

  const excludedSet = useMemo(() => new Set(excludedHeroIds), [excludedHeroIds]);

  const filteredHeroes = useMemo(() => {
    const available = heroes.filter((h) => !excludedSet.has(h.id));
    const normQuery = normalizeSearch(query);

    if (!normQuery) {
      return [...available].sort((a, b) => a.name.localeCompare(b.name, 'pt-BR'));
    }

    const prefixMatches: OverwatchHero[] = [];
    const aliasOrSubstringMatches: OverwatchHero[] = [];

    available.forEach((hero) => {
      const normName = normalizeSearch(hero.name);
      const normAliases = (hero.aliases ?? []).map(normalizeSearch);

      if (normName.startsWith(normQuery) || normAliases.some((a) => a.startsWith(normQuery))) {
        prefixMatches.push(hero);
      } else if (
        normName.includes(normQuery) ||
        normAliases.some((a) => a.includes(normQuery))
      ) {
        aliasOrSubstringMatches.push(hero);
      }
    });

    prefixMatches.sort((a, b) => a.name.localeCompare(b.name, 'pt-BR'));
    aliasOrSubstringMatches.sort((a, b) => a.name.localeCompare(b.name, 'pt-BR'));

    return [...prefixMatches, ...aliasOrSubstringMatches];
  }, [heroes, excludedSet, query]);

  useEffect(() => {
    setHighlightedIndex(0);
  }, [query, excludedHeroIds.length]);

  useEffect(() => {
    function handleOutsideClick(e: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  useEffect(() => {
    if (!isOpen || !listRef.current) return;
    const activeEl = listRef.current.children[highlightedIndex] as HTMLElement | undefined;
    if (activeEl) {
      activeEl.scrollIntoView({ block: 'nearest' });
    }
  }, [highlightedIndex, isOpen]);

  const commitHero = (hero: OverwatchHero) => {
    if (disabled) return;
    onSelectHero(hero);
    setQuery('');
    setIsOpen(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (disabled) return;

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (!isOpen) {
        setIsOpen(true);
        return;
      }
      if (filteredHeroes.length > 0) {
        setHighlightedIndex((prev) => (prev + 1) % filteredHeroes.length);
      }
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (!isOpen) {
        setIsOpen(true);
        return;
      }
      if (filteredHeroes.length > 0) {
        setHighlightedIndex(
          (prev) => (prev - 1 + filteredHeroes.length) % filteredHeroes.length
        );
      }
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (filteredHeroes.length > 0 && (isOpen || query.trim().length > 0)) {
        const chosen = filteredHeroes[highlightedIndex] ?? filteredHeroes[0];
        if (chosen) {
          commitHero(chosen);
        }
      }
    } else if (e.key === 'Escape') {
      setIsOpen(false);
    }
  };

  if (disabled) {
    return null;
  }

  return (
    <div className="hero-search-container" ref={containerRef}>
      <div
        className={`hero-search-box ${isOpen ? 'focused' : ''}`}
        onClick={() => {
          inputRef.current?.focus();
          setIsOpen(true);
        }}
      >
        <Search size={16} className="hero-search-icon" />
        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setIsOpen(true);
          }}
          onFocus={() => setIsOpen(true)}
          onClick={(e) => {
            e.stopPropagation();
            setIsOpen(true);
          }}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          className="hero-search-input"
          autoComplete="off"
          spellCheck={false}
          aria-label="Buscar herói de Overwatch"
          aria-expanded={isOpen}
        />
        {query ? (
          <button
            type="button"
            className="hero-search-clear"
            onClick={(e) => {
              e.stopPropagation();
              setQuery('');
              setIsOpen(true);
              inputRef.current?.focus();
            }}
            aria-label="Limpar busca"
          >
            <X size={16} />
          </button>
        ) : (
          <button
            type="button"
            className="hero-search-clear"
            onClick={(e) => {
              e.stopPropagation();
              soundEngine.playSelect();
              setIsOpen((prev) => !prev);
              if (!isOpen) inputRef.current?.focus();
            }}
            aria-label="Abrir lista de heróis"
            title="Mostrar lista de heróis"
          >
            <ChevronDown size={17} />
          </button>
        )}
        <button
          type="button"
          className="hero-search-submit"
          disabled={filteredHeroes.length === 0}
          onClick={(e) => {
            e.stopPropagation();
            if (!isOpen && query.trim().length === 0) {
              setIsOpen(true);
              inputRef.current?.focus();
              return;
            }
            const chosen = filteredHeroes[highlightedIndex] ?? filteredHeroes[0];
            if (chosen) commitHero(chosen);
          }}
          title="Confirmar palpite"
        >
          <span>Enviar</span>
          <ChevronRight size={17} />
        </button>
      </div>

      {isOpen && (
        <div className="hero-search-dropdown">
          {filteredHeroes.length === 0 ? (
            <div className="hero-search-empty">
              Nenhum herói disponível corresponde a <strong>"{query}"</strong>.
            </div>
          ) : (
            <ul ref={listRef} className="hero-search-list" role="listbox">
              {filteredHeroes.map((hero, index) => {
                const isHighlighted = index === highlightedIndex;
                return (
                  <li
                    key={hero.id}
                    role="option"
                    aria-selected={isHighlighted}
                    className={`hero-search-item ${isHighlighted ? 'highlighted' : ''}`}
                    onMouseEnter={() => {
                      if (highlightedIndex !== index) soundEngine.playHover();
                      setHighlightedIndex(index);
                    }}
                    onMouseDown={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      commitHero(hero);
                    }}
                  >
                    <HeroAvatar hero={hero} size={32} />
                    <div className="hero-search-item-info">
                      <span className="hero-search-item-name">{hero.name}</span>
                      <span className="hero-search-item-meta">
                        {hero.region} • {hero.releaseYear}
                      </span>
                    </div>
                    <span className={`role-pill role-${hero.role.toLowerCase()}`}>
                      <RoleEmblem role={hero.role} size={12} />
                      <span>{hero.role}</span>
                    </span>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      )}
    </div>
  );
};
