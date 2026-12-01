import React from 'react';

interface DecorIconProps {
  size?: number;
  className?: string;
}

export const SantaHatSvg: React.FC<DecorIconProps> = ({ size = 28, className = '' }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 48 48"
    fill="none"
    aria-hidden="true"
    className={className}
  >
    {/* Red hat body */}
    <path
      d="M7 33C9 19 18 10 29 11C35 11.5 39 16 40 22C34 21 30 24 28 28L7 33Z"
      fill="#c93838"
      stroke="#8f2020"
      strokeWidth="1.5"
      strokeLinejoin="round"
    />
    {/* Subtle darker fold */}
    <path
      d="M27 12C33 13 37 17 39 22C35 20.5 31 22 29 25C29 19 28 15 27 12Z"
      fill="#a82828"
    />
    {/* White fluffy trim */}
    <rect
      x="4"
      y="30"
      width="31"
      height="7.5"
      rx="3.75"
      transform="rotate(-7 4 30)"
      fill="#f4f8fc"
      stroke="#cbd9e6"
      strokeWidth="1.4"
    />
    {/* Pom-pom */}
    <circle
      cx="40.5"
      cy="23.5"
      r="4.5"
      fill="#f4f8fc"
      stroke="#cbd9e6"
      strokeWidth="1.3"
    />
  </svg>
);

export const HollyCornerSvg: React.FC<DecorIconProps> = ({ size = 34, className = '' }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 48 48"
    fill="none"
    aria-hidden="true"
    className={className}
  >
    {/* Left holly leaf */}
    <path
      d="M25 22C19 14 10 13 6 19C10 22 9 27 13 29C17 27 21 26 25 22Z"
      fill="#26734d"
      stroke="#194d33"
      strokeWidth="1.4"
      strokeLinejoin="round"
    />
    {/* Right holly leaf */}
    <path
      d="M27 22C34 15 41 18 43 25C38 26 37 31 32 32C30 28 28 25 27 22Z"
      fill="#2f8a5c"
      stroke="#194d33"
      strokeWidth="1.4"
      strokeLinejoin="round"
    />
    {/* Top pine sprig */}
    <path
      d="M26 20C23 12 26 6 32 5C33 10 31 16 26 20Z"
      fill="#216342"
      stroke="#17452e"
      strokeWidth="1.3"
      strokeLinejoin="round"
    />
    {/* Festive red berries */}
    <circle cx="24" cy="24" r="3.4" fill="#d43b3b" stroke="#8f2020" strokeWidth="1.1" />
    <circle cx="29.5" cy="25.5" r="3.2" fill="#c22f2f" stroke="#8f2020" strokeWidth="1.1" />
    <circle cx="26.5" cy="29.2" r="3.1" fill="#e04848" stroke="#8f2020" strokeWidth="1.1" />
    {/* Berry highlights */}
    <circle cx="23.2" cy="23.1" r="0.9" fill="#ffd6d6" />
    <circle cx="28.8" cy="24.6" r="0.85" fill="#ffd6d6" />
    <circle cx="25.8" cy="28.3" r="0.85" fill="#ffd6d6" />
  </svg>
);

const LIGHT_BULBS = [
  { color: '#d94141', delay: '0s' },
  { color: '#e6a62e', delay: '0.6s' },
  { color: '#2e9e62', delay: '1.2s' },
  { color: '#7cc4f0', delay: '1.8s' },
  { color: '#d94141', delay: '0.3s' },
  { color: '#e6a62e', delay: '0.9s' },
  { color: '#2e9e62', delay: '1.5s' },
  { color: '#7cc4f0', delay: '2.1s' },
  { color: '#d94141', delay: '0.5s' },
  { color: '#e6a62e', delay: '1.1s' },
  { color: '#2e9e62', delay: '1.7s' },
  { color: '#7cc4f0', delay: '0.2s' },
  { color: '#d94141', delay: '0.8s' },
  { color: '#e6a62e', delay: '1.4s' },
  { color: '#2e9e62', delay: '2.0s' },
  { color: '#7cc4f0', delay: '0.4s' },
  { color: '#d94141', delay: '1.0s' },
  { color: '#e6a62e', delay: '1.6s' },
];

export const FairyLightsGarland: React.FC = () => (
  <div className="xmas-garland" aria-hidden="true">
    <div className="xmas-garland-wire" />
    <div className="xmas-garland-bulbs">
      {LIGHT_BULBS.map((bulb, idx) => (
        <span
          key={idx}
          className="xmas-bulb"
          style={{
            backgroundColor: bulb.color,
            animationDelay: bulb.delay,
          }}
        />
      ))}
    </div>
  </div>
);

interface SnowItem {
  left: string;
  size: number;
  duration: string;
  delay: string;
  opacity: number;
  glyph?: string;
}

const SNOW_ITEMS: SnowItem[] = [
  { left: '3%', size: 4, duration: '13s', delay: '-2s', opacity: 0.45 },
  { left: '7%', size: 12, duration: '18s', delay: '-8s', opacity: 0.34, glyph: '❄' },
  { left: '12%', size: 3, duration: '16s', delay: '-5s', opacity: 0.38 },
  { left: '17%', size: 10, duration: '21s', delay: '-14s', opacity: 0.28, glyph: '❅' },
  { left: '22%', size: 4, duration: '14s', delay: '-1s', opacity: 0.42 },
  { left: '27%', size: 3, duration: '19s', delay: '-11s', opacity: 0.32 },
  { left: '32%', size: 13, duration: '17s', delay: '-6s', opacity: 0.34, glyph: '❄' },
  { left: '37%', size: 3, duration: '22s', delay: '-16s', opacity: 0.28 },
  { left: '42%', size: 5, duration: '15s', delay: '-3s', opacity: 0.42 },
  { left: '47%', size: 11, duration: '20s', delay: '-9s', opacity: 0.3, glyph: '❅' },
  { left: '52%', size: 3, duration: '14s', delay: '-12s', opacity: 0.36 },
  { left: '58%', size: 4, duration: '18s', delay: '-4s', opacity: 0.4 },
  { left: '63%', size: 12, duration: '16s', delay: '-10s', opacity: 0.35, glyph: '❄' },
  { left: '68%', size: 3, duration: '21s', delay: '-7s', opacity: 0.3 },
  { left: '73%', size: 5, duration: '13s', delay: '-13s', opacity: 0.44 },
  { left: '78%', size: 10, duration: '19s', delay: '-2s', opacity: 0.3, glyph: '❅' },
  { left: '83%', size: 4, duration: '15s', delay: '-15s', opacity: 0.38 },
  { left: '88%', size: 13, duration: '17s', delay: '-5s', opacity: 0.36, glyph: '❄' },
  { left: '93%', size: 3, duration: '20s', delay: '-9s', opacity: 0.34 },
  { left: '97%', size: 4, duration: '14s', delay: '-1s', opacity: 0.44 },
  { left: '19%', size: 3, duration: '17s', delay: '-18s', opacity: 0.32 },
  { left: '49%', size: 4, duration: '15s', delay: '-7s', opacity: 0.36 },
  { left: '76%', size: 3, duration: '16s', delay: '-11s', opacity: 0.34 },
  { left: '91%', size: 5, duration: '18s', delay: '-6s', opacity: 0.4 },
];

export const SnowfallOverlay: React.FC = () => (
  <div className="ow-snow-layer" aria-hidden="true">
    {SNOW_ITEMS.map((item, idx) =>
      item.glyph ? (
        <span
          key={idx}
          className="ow-snowflake-glyph"
          style={{
            left: item.left,
            fontSize: `${item.size}px`,
            animationDuration: item.duration,
            animationDelay: item.delay,
            opacity: item.opacity,
          }}
        >
          {item.glyph}
        </span>
      ) : (
        <span
          key={idx}
          className="ow-snowflake"
          style={{
            left: item.left,
            width: item.size,
            height: item.size,
            animationDuration: item.duration,
            animationDelay: item.delay,
            opacity: item.opacity,
          }}
        />
      )
    )}
  </div>
);
