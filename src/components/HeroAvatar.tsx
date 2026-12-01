import React, { useEffect, useState } from 'react';
import { OverwatchHero } from '../types';
import { RoleEmblem } from './RoleEmblem';

interface HeroAvatarProps {
  hero: OverwatchHero;
  size?: number;
  className?: string;
}

function getHeroInitials(name: string): string {
  if (name === 'Soldado: 76') return '76';
  if (name === 'D.Va') return 'DV';
  const parts = name.replace(/[^a-zA-ZÀ-ÿ0-9 ]/g, '').trim().split(/\s+/);
  if (parts.length >= 2) {
    return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
  }
  return name.slice(0, 2).toUpperCase();
}

export const HeroAvatar: React.FC<HeroAvatarProps> = ({
  hero,
  size = 48,
  className = '',
}) => {
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setImgFailed(false);
  }, [hero.portraitUrl]);

  return (
    <div
      className={`hero-avatar-frame ${className}`}
      style={{
        width: size,
        height: size,
        minWidth: size,
        minHeight: size,
        ['--hero-accent' as string]: hero.accentColor,
        ['--hero-secondary' as string]: hero.secondaryColor,
      }}
    >
      {!imgFailed && hero.portraitUrl ? (
        <img
          src={hero.portraitUrl}
          alt={hero.name}
          width={size}
          height={size}
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className="hero-avatar-img"
        />
      ) : (
        <div className="hero-avatar-fallback" aria-label={hero.name}>
          <span className="hero-avatar-initials">{getHeroInitials(hero.name)}</span>
          <span className="hero-avatar-role-watermark">
            <RoleEmblem role={hero.role} size={Math.max(12, Math.round(size * 0.32))} />
          </span>
        </div>
      )}
    </div>
  );
};
