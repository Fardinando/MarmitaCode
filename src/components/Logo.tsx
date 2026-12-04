import React from 'react';

type Props = {
  className?: string;
  /** 'dark' = texto escuro pra fundo claro. 'light' = texto claro pra fundo escuro. */
  variant?: 'dark' | 'light';
};

export const Logo = ({ className = '', variant = 'dark' }: Props) => {
  const textColor = variant === 'light' ? '#F5F6F8' : '#0B0C0E';
  const panStroke = variant === 'light' ? '#F5F6F8' : '#0B0C0E';
  const lidFill = variant === 'light' ? '#F5F6F8' : '#0B0C0E';
  const lidKnob = variant === 'light' ? '#C9CBD1' : '#4A4D55';

  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      <div className="relative w-8 h-8 md:w-9 md:h-9 shrink-0">
        <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
          <path d="M70 10C75 18 70 24 75 32" stroke="#FF7A00" strokeWidth="5" strokeLinecap="round" />
          <path d="M85 15C90 23 85 29 90 37" stroke="#FF7A00" strokeWidth="5" strokeLinecap="round" />
          <path d="M100 20C105 28 100 34 105 42" stroke="#FF7A00" strokeWidth="5" strokeLinecap="round" />
          <path d="M25 55L90 40C92 39 94 40 94 42L94 52L25 65V55Z" fill={lidFill} />
          <rect x="50" y="40" width="15" height="6" rx="2" transform="rotate(-13 50 40)" fill={lidKnob} />
          <path d="M35 65H110L102 95C100 102 94 107 86 107H59C51 107 45 102 43 95L35 65Z" stroke={panStroke} strokeWidth="7" strokeLinejoin="round" />
          <path d="M58 75L50 85L58 95" stroke="#FF7A00" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M82 75L90 85L82 95" stroke="#FF7A00" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M74 72L66 98" stroke="#FF7A00" strokeWidth="4" strokeLinecap="round" />
        </svg>
      </div>
      <span
        className="text-[16px] md:text-[18px] font-semibold tracking-[-0.2px] leading-none"
        style={{ fontFamily: 'var(--font-alata), sans-serif', color: textColor }}
      >
        Marmita<span style={{ color: '#FF7A00' }}>Code</span>
      </span>
    </div>
  );
};
