import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ChevronDown, ChevronRight, MapPin, Search, X } from 'lucide-react';
import { OverwatchMap } from '../types';
import { soundEngine } from '../utils/audio';

interface MapSearchInputProps {
  maps: OverwatchMap[];
  excludedMapIds: string[];
  onSelectMap: (map: OverwatchMap) => void;
  disabled?: boolean;
}

function normalizeSearch(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

export const MapSearchInput: React.FC<MapSearchInputProps> = ({
  maps,
  excludedMapIds,
  onSelectMap,
  disabled = false,
}) => {
  const [query, setQuery] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [highlightedIndex, setHighlightedIndex] = useState(0);

  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLUListElement>(null);

  const excludedSet = useMemo(() => new Set(excludedMapIds), [excludedMapIds]);

  const filteredMaps = useMemo(() => {
    const available = maps.filter((m) => !excludedSet.has(m.id));
    const normQuery = normalizeSearch(query);

    if (!normQuery) {
      return [...available].sort((a, b) => a.name.localeCompare(b.name, 'pt-BR'));
    }

    const prefixMatches: OverwatchMap[] = [];
    const subMatches: OverwatchMap[] = [];

    available.forEach((mapItem) => {
      const normName = normalizeSearch(mapItem.name);
      const normCountry = normalizeSearch(mapItem.country);
      const normAliases = (mapItem.aliases ?? []).map(normalizeSearch);

      if (normName.startsWith(normQuery) || normAliases.some((a) => a.startsWith(normQuery))) {
        prefixMatches.push(mapItem);
      } else if (
        normName.includes(normQuery) ||
        normCountry.includes(normQuery) ||
        normAliases.some((a) => a.includes(normQuery))
      ) {
        subMatches.push(mapItem);
      }
    });

    prefixMatches.sort((a, b) => a.name.localeCompare(b.name, 'pt-BR'));
    subMatches.sort((a, b) => a.name.localeCompare(b.name, 'pt-BR'));

    return [...prefixMatches, ...subMatches];
  }, [maps, excludedSet, query]);

  useEffect(() => {
    setHighlightedIndex(0);
  }, [query, excludedMapIds.length]);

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

  const commitMap = (mapItem: OverwatchMap) => {
    if (disabled) return;
    onSelectMap(mapItem);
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
      if (filteredMaps.length > 0) {
        setHighlightedIndex((prev) => (prev + 1) % filteredMaps.length);
      }
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (!isOpen) {
        setIsOpen(true);
        return;
      }
      if (filteredMaps.length > 0) {
        setHighlightedIndex((prev) => (prev - 1 + filteredMaps.length) % filteredMaps.length);
      }
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (filteredMaps.length > 0 && (isOpen || query.trim().length > 0)) {
        const chosen = filteredMaps[highlightedIndex] ?? filteredMaps[0];
        if (chosen) commitMap(chosen);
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
          placeholder="Digite ou clique para escolher um mapa (ex: King's Row, Paraíso, Ilios)..."
          className="hero-search-input"
          autoComplete="off"
          spellCheck={false}
          aria-label="Buscar mapa de Overwatch"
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
            aria-label="Abrir lista de mapas"
          >
            <ChevronDown size={17} />
          </button>
        )}
        <button
          type="button"
          className="hero-search-submit"
          disabled={filteredMaps.length === 0}
          onClick={(e) => {
            e.stopPropagation();
            if (!isOpen && query.trim().length === 0) {
              setIsOpen(true);
              inputRef.current?.focus();
              return;
            }
            const chosen = filteredMaps[highlightedIndex] ?? filteredMaps[0];
            if (chosen) commitMap(chosen);
          }}
        >
          <span>Enviar</span>
          <ChevronRight size={17} />
        </button>
      </div>

      {isOpen && (
        <div className="hero-search-dropdown">
          {filteredMaps.length === 0 ? (
            <div className="hero-search-empty">
              Nenhum mapa disponível corresponde a <strong>"{query}"</strong>.
            </div>
          ) : (
            <ul ref={listRef} className="hero-search-list" role="listbox">
              {filteredMaps.map((mapItem, index) => {
                const isHighlighted = index === highlightedIndex;
                return (
                  <li
                    key={mapItem.id}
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
                      commitMap(mapItem);
                    }}
                  >
                    <div className="map-mini-icon">
                      <MapPin size={14} />
                    </div>
                    <div className="hero-search-item-info">
                      <span className="hero-search-item-name">{mapItem.name}</span>
                      <span className="hero-search-item-meta">
                        {mapItem.country} • {mapItem.continent}
                      </span>
                    </div>
                    <span className="role-pill">{mapItem.gamemode}</span>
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
