import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ChevronDown, ChevronRight, Palette, Search, X } from 'lucide-react';
import { HeroSkin } from '../types';
import { soundEngine } from '../utils/audio';
import { normalizeSkinName } from '../utils/skinResolver';

interface SkinSearchInputProps {
  skins: HeroSkin[];
  excludedSkinIds: string[];
  heroName: string;
  onSelectSkin: (skin: HeroSkin) => void;
  disabled?: boolean;
}

export const SkinSearchInput: React.FC<SkinSearchInputProps> = ({
  skins,
  excludedSkinIds,
  heroName,
  onSelectSkin,
  disabled = false,
}) => {
  const [query, setQuery] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [highlightedIndex, setHighlightedIndex] = useState(0);

  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLUListElement>(null);

  const excludedSet = useMemo(() => new Set(excludedSkinIds), [excludedSkinIds]);

  const filteredSkins = useMemo(() => {
    const available = skins.filter((s) => !excludedSet.has(s.id));
    const normQuery = normalizeSkinName(query);

    if (!normQuery) {
      return [...available].sort((a, b) => a.name.localeCompare(b.name, 'en'));
    }

    const prefixMatches: HeroSkin[] = [];
    const subMatches: HeroSkin[] = [];

    available.forEach((skin) => {
      const normName = normalizeSkinName(skin.name);
      if (normName.startsWith(normQuery)) {
        prefixMatches.push(skin);
      } else if (normName.includes(normQuery)) {
        subMatches.push(skin);
      }
    });

    prefixMatches.sort((a, b) => a.name.localeCompare(b.name, 'en'));
    subMatches.sort((a, b) => a.name.localeCompare(b.name, 'en'));

    return [...prefixMatches, ...subMatches];
  }, [skins, excludedSet, query]);

  useEffect(() => {
    setHighlightedIndex(0);
  }, [query, excludedSkinIds.length]);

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

  const commitSkin = (skin: HeroSkin) => {
    if (disabled) return;
    onSelectSkin(skin);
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
      if (filteredSkins.length > 0) {
        setHighlightedIndex((prev) => (prev + 1) % filteredSkins.length);
      }
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (!isOpen) {
        setIsOpen(true);
        return;
      }
      if (filteredSkins.length > 0) {
        setHighlightedIndex((prev) => (prev - 1 + filteredSkins.length) % filteredSkins.length);
      }
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (filteredSkins.length > 0 && (isOpen || query.trim().length > 0)) {
        const chosen = filteredSkins[highlightedIndex] ?? filteredSkins[0];
        if (chosen) commitSkin(chosen);
      }
    } else if (e.key === 'Escape') {
      setIsOpen(false);
    }
  };

  if (disabled) return null;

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
          placeholder={`Digite o nome da Skin de ${heroName} (ex: Shrike, Graffiti, Witch)...`}
          className="hero-search-input"
          autoComplete="off"
          spellCheck={false}
          aria-label={`Buscar nome da skin de ${heroName}`}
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
            aria-label="Abrir lista de skins"
            title="Mostrar skins do herói"
          >
            <ChevronDown size={17} />
          </button>
        )}
        <button
          type="button"
          className="hero-search-submit"
          disabled={filteredSkins.length === 0}
          onClick={(e) => {
            e.stopPropagation();
            if (!isOpen && query.trim().length === 0) {
              setIsOpen(true);
              inputRef.current?.focus();
              return;
            }
            const chosen = filteredSkins[highlightedIndex] ?? filteredSkins[0];
            if (chosen) commitSkin(chosen);
          }}
          title="Enviar nome da skin"
        >
          <span>Enviar</span>
          <ChevronRight size={17} />
        </button>
      </div>

      {isOpen && (
        <div className="hero-search-dropdown">
          {filteredSkins.length === 0 ? (
            <div className="hero-search-empty">
              Nenhuma skin de {heroName} corresponde a <strong>"{query}"</strong>.
            </div>
          ) : (
            <ul ref={listRef} className="hero-search-list" role="listbox">
              {filteredSkins.map((skin, index) => {
                const isHighlighted = index === highlightedIndex;
                return (
                  <li
                    key={skin.id}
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
                      commitSkin(skin);
                    }}
                  >
                    <div className="map-mini-icon">
                      <Palette size={14} />
                    </div>
                    <div className="hero-search-item-info">
                      <span className="hero-search-item-name">{skin.name}</span>
                      <span className="hero-search-item-meta">Skin de {heroName}</span>
                    </div>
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
