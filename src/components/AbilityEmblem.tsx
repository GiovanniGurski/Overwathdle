import React, { useEffect, useState } from 'react';
import { AbilityVisualMotif, HeroSignatureAbility } from '../types';

interface AbilityEmblemProps {
  ability: HeroSignatureAbility;
  accentColor?: string;
  secondaryColor?: string;
  rotationDeg?: number;
  grayscale?: boolean;
  size?: number;
}

const FallbackMotifSvg: React.FC<{ motif: AbilityVisualMotif }> = ({ motif }) => {
  switch (motif) {
    case 'chrono':
      return (
        <path
          d="M32 14A18 18 0 1 0 50 32M32 10V18M32 22V33L40 38"
          stroke="currentColor"
          strokeWidth="3.5"
          strokeLinecap="round"
          fill="none"
        />
      );
    case 'barrier':
      return (
        <path
          d="M16 18L32 11L48 18V33C48 43 41 50 32 54C23 50 16 43 16 33V18Z"
          stroke="currentColor"
          strokeWidth="3.5"
          fill="currentColor"
          fillOpacity="0.18"
        />
      );
    case 'blade':
    case 'spear':
      return (
        <path
          d="M14 50L48 16M40 14H50V24M18 38L26 46"
          stroke="currentColor"
          strokeWidth="3.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
      );
    case 'sonic':
      return (
        <path
          d="M18 32C18 24 24 18 32 18C40 18 46 24 46 32M12 32C12 21 21 12 32 12C43 12 52 21 52 32M26 38L32 26L38 38"
          stroke="currentColor"
          strokeWidth="3.2"
          strokeLinecap="round"
          fill="none"
        />
      );
    case 'rocket':
    case 'explosive':
      return (
        <path
          d="M32 12L38 24L50 26L41 35L43 48L32 42L21 48L23 35L14 26L26 24L32 12Z"
          stroke="currentColor"
          strokeWidth="3.2"
          strokeLinejoin="round"
          fill="currentColor"
          fillOpacity="0.2"
        />
      );
    case 'wings':
    case 'biotic':
      return (
        <path
          d="M28 16H36V28H48V36H36V48H28V36H16V28H28V16Z"
          stroke="currentColor"
          strokeWidth="3.2"
          fill="currentColor"
          fillOpacity="0.22"
        />
      );
    default:
      return (
        <>
          <circle
            cx="32"
            cy="32"
            r="15"
            stroke="currentColor"
            strokeWidth="3.4"
            fill="currentColor"
            fillOpacity="0.16"
          />
          <path
            d="M32 11V19M32 45V53M11 32H19M45 32H53"
            stroke="currentColor"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
        </>
      );
  }
};

export const AbilityEmblem: React.FC<AbilityEmblemProps> = ({
  ability,
  accentColor = '#e8901a',
  secondaryColor = '#1f2933',
  rotationDeg = 0,
  grayscale = false,
  size = 108,
}) => {
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setImgFailed(false);
  }, [ability.iconUrl]);

  return (
    <div
      className={`ability-emblem-stage ${grayscale ? 'is-mono' : 'is-colored'}`}
      style={{
        width: size,
        height: size,
        ['--ability-accent' as string]: grayscale ? '#364554' : accentColor,
        ['--ability-secondary' as string]: grayscale ? '#1f2933' : secondaryColor,
      }}
    >
      <div
        className="ability-emblem-inner"
        style={{
          transform: `rotate(${rotationDeg}deg)`,
          opacity: grayscale ? 0.78 : 1,
        }}
      >
        {!imgFailed && ability.iconUrl ? (
          <img
            src={ability.iconUrl}
            alt="Ícone de Habilidade Misteriosa"
            width={Math.round(size * 0.64)}
            height={Math.round(size * 0.64)}
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="ability-emblem-img"
            draggable={false}
          />
        ) : (
          <svg
            width={Math.round(size * 0.66)}
            height={Math.round(size * 0.66)}
            viewBox="0 0 64 64"
            className="ability-emblem-svg"
          >
            <FallbackMotifSvg motif={ability.motif} />
          </svg>
        )}
      </div>
    </div>
  );
};
