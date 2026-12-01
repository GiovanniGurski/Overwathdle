import React from 'react';
import { HeroRole } from '../types';

interface RoleEmblemProps {
  role: HeroRole;
  size?: number;
  className?: string;
}

export const RoleEmblem: React.FC<RoleEmblemProps> = ({
  role,
  size = 18,
  className = '',
}) => {
  if (role === 'Tanque') {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        className={className}
        aria-label="Tanque"
      >
        <path
          d="M4 5.5L12 2.5L20 5.5V11.5C20 16.6 16.6 20.4 12 22C7.4 20.4 4 16.6 4 11.5V5.5Z"
          fill="currentColor"
          fillOpacity="0.22"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path
          d="M12 6V18.5"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  if (role === 'Dano') {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        className={className}
        aria-label="Dano"
      >
        <path
          d="M6.5 8L8 4.5L9.5 8V19H6.5V8Z"
          fill="currentColor"
        />
        <path
          d="M10.5 6.5L12 3L13.5 6.5V19H10.5V6.5Z"
          fill="currentColor"
        />
        <path
          d="M14.5 8L16 4.5L17.5 8V19H14.5V8Z"
          fill="currentColor"
        />
      </svg>
    );
  }

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      aria-label="Suporte"
    >
      <path
        d="M9.5 4H14.5V9.5H20V14.5H14.5V20H9.5V14.5H4V9.5H9.5V4Z"
        fill="currentColor"
        fillOpacity="0.25"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinejoin="round"
      />
    </svg>
  );
};
