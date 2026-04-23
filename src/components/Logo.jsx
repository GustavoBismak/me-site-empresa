import React from 'react';

export default function Logo({ className = '', width = "40", height = "40" }) {
  return (
    <div className={className} style={{ width: `${width}px`, height: `${height}px`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <svg 
        viewBox="15 5 80 95" 
        fill="none" 
        xmlns="http://www.w3.org/2000/svg"
        style={{ width: '100%', height: '100%', filter: 'drop-shadow(0px 4px 8px rgba(0,0,0,0.3))' }}
      >
        <defs>
          <linearGradient id="cyanGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#06B6D4" />
            <stop offset="100%" stopColor="#0284C7" />
          </linearGradient>
          <linearGradient id="blueGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#3B82F6" />
            <stop offset="100%" stopColor="#1D4ED8" />
          </linearGradient>
          <linearGradient id="darkGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#1E40AF" />
            <stop offset="100%" stopColor="#0F172A" />
          </linearGradient>
        </defs>

        {/* Left Pillar */}
        <rect x="20" y="25" width="20" height="55" fill="url(#darkGrad)" />
        
        {/* Bottom Loop */}
        <path 
          d="M 20 95 L 65 95 L 90 70 L 65 45 L 40 45 L 40 60 L 65 60 L 75 70 L 65 80 L 20 80 Z" 
          fill="url(#blueGrad)" 
        />
        
        {/* Top Loop */}
        <path 
          d="M 20 10 L 65 10 L 90 35 L 65 60 L 40 60 L 40 45 L 65 45 L 75 35 L 65 25 L 20 25 Z" 
          fill="url(#cyanGrad)" 
        />
      </svg>
    </div>
  );
}
