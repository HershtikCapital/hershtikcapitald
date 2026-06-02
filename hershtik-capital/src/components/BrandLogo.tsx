import React from 'react';

interface BrandLogoProps {
  className?: string;
  size?: number;
}

export default function BrandLogo({ className = 'h-10 w-10', size }: BrandLogoProps) {
  const dimensions = size ? { width: size, height: size } : {};

  return (
    <svg
      viewBox="0 0 200 200"
      className={`${className} transition-all duration-300`}
      style={dimensions}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      id="hershtik-capital-custom-logo"
    >
      <defs>
        {/* Rich Radial Background matching the premium twilight dark palette */}
        <radialGradient id="logoBg" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#112240" />
          <stop offset="70%" stopColor="#0A192F" />
          <stop offset="100%" stopColor="#050C16" />
        </radialGradient>

        {/* 3D Gold Gradients */}
        <linearGradient id="goldLight" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F9F5E8" />
          <stop offset="40%" stopColor="#D4AF37" />
          <stop offset="100%" stopColor="#AA7C11" />
        </linearGradient>

        <linearGradient id="goldDark" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#AA7C11" />
          <stop offset="50%" stopColor="#91713B" />
          <stop offset="100%" stopColor="#5B451E" />
        </linearGradient>

        {/* Gold Accent for structural highlights */}
        <linearGradient id="goldAccent" x1="100%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#D4AF37" />
          <stop offset="100%" stopColor="#C5A059" />
        </linearGradient>

        {/* Silver/Steel Gradients */}
        <linearGradient id="silverBright" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="50%" stopColor="#E2E8F0" />
          <stop offset="100%" stopColor="#94A3B8" />
        </linearGradient>

        <linearGradient id="silverDark" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#94A3B8" />
          <stop offset="100%" stopColor="#475569" />
        </linearGradient>

        {/* Outer Ring Gold sheen */}
        <linearGradient id="ringGold" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F9F5E8" />
          <stop offset="30%" stopColor="#D4AF37" />
          <stop offset="70%" stopColor="#C5A059" />
          <stop offset="100%" stopColor="#AA7C11" />
        </linearGradient>
      </defs>

      {/* 1. Logo Outer Circular Background */}
      <circle cx="100" cy="100" r="95" fill="url(#logoBg)" stroke="#1E293B" strokeWidth="1" />

      {/* 2. Concentric Luxury Rings */}
      {/* Outer elegant Gold Ring */}
      <circle cx="100" cy="100" r="91" stroke="url(#ringGold)" strokeWidth="2.5" opacity="0.95" />
      {/* Inner subtle Silver/Gray Ring */}
      <circle cx="100" cy="100" r="86" stroke="url(#silverDark)" strokeWidth="0.5" opacity="0.4" />

      {/* 3. Modern Real Estate Skylines / Architectural Pillars (Sitting background to text) */}
      <g id="skyscrapers" opacity="0.85">
        {/* Left tower (Silver/Steel structure with architectural vertical pillars) */}
        <path d="M 60,115 L 60,78 L 74,68 L 78,71 L 78,115 Z" fill="url(#silverDark)" />
        <path d="M 64,115 L 64,74 L 74,68 L 74,115 Z" fill="url(#silverBright)" />
        {/* Vertical striping highlights */}
        <line x1="68" y1="72" x2="68" y2="115" stroke="#FFFFFF" strokeWidth="0.75" opacity="0.3" />
        <line x1="71" y1="70" x2="71" y2="115" stroke="#FFFFFF" strokeWidth="0.75" opacity="0.3" />

        {/* Central master tower (Striking, Tall, Gold structure with a slanted roof pointing up/right) */}
        {/* Left facet (brighter gold) */}
        <path d="M 94,115 L 94,54 L 104,45 L 104,115 Z" fill="url(#goldLight)" />
        {/* Right facet (deeper/bronze gold) */}
        <path d="M 104,115 L 104,45 L 110,38 L 110,115 Z" fill="url(#goldDark)" />
        {/* Sharp roof bezel highlight */}
        <path d="M 94,54 L 104,45 L 110,38" stroke="#FFFFFF" strokeWidth="1" strokeLinecap="round" opacity="0.3" />

        {/* Right tower block (Modern architectural frame cutout) */}
        {/* Right backboard */}
        <path d="M 110,115 L 110,74 L 114,71 L 123,78 L 123,115 Z" fill="url(#silverDark)" />
        {/* Right mid-section with vertical columns */}
        <path d="M 114,115 L 114,82 L 123,78 L 123,115 Z" fill="url(#silverBright)" />
        {/* Individual building slits */}
        <line x1="117" y1="83" x2="117" y2="115" stroke="#1E293B" strokeWidth="1" opacity="0.7" />
        <line x1="120" y1="81" x2="120" y2="115" stroke="#1E293B" strokeWidth="1" opacity="0.7" />
      </g>

      {/* 4. Elegant Intertwined "H" and "C" Monogram Layer */}
      <g id="monogram" transform="translate(0, 10)">
        {/* Beautiful Serif H in Gold */}
        {/* Left Stem of H */}
        <path
          d="M 52,82 L 70,82 L 65,88 L 65,124 L 70,130 L 52,130 L 57,124 L 57,88 Z"
          fill="url(#goldLight)"
          stroke="url(#goldDark)"
          strokeWidth="0.5"
        />
        {/* Right Stem of H */}
        <path
          d="M 80,82 L 98,82 L 93,88 L 93,124 L 98,130 L 80,130 L 85,124 L 85,88 Z"
          fill="url(#goldLight)"
          stroke="url(#goldDark)"
          strokeWidth="0.5"
        />
        {/* H Horizontal Connection Bar */}
        <rect
          x="65"
          y="103"
          width="20"
          height="6"
          fill="url(#goldAccent)"
          stroke="url(#goldDark)"
          strokeWidth="0.5"
        />

        {/* Intertwined elegant Serif C in Silver/Steel */}
        {/* It curves behind the left stem of H but overlaps the right stem of H for a classic prestige feel */}
        <path
          d="M 128,84 Q 106,84 104,106 Q 102,128 124,128 Q 134,128 136,120 L 131,119 Q 128,123 123,123 Q 112,123 110,106 Q 108,89 122,89 Q 128,89 130,93 L 136,91 Q 133,84 128,84 Z"
          fill="url(#silverBright)"
          stroke="url(#silverDark)"
          strokeWidth="0.5"
          filter="drop-shadow(0px 2px 4px rgba(0,0,0,0.5))"
        />
      </g>
    </svg>
  );
}
