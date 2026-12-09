import React, { useState, useRef } from 'react';

export interface SpotlightCardProps {
  children: React.ReactNode;
  className?: string;
  spotlightColor?: string;
  enableTilt?: boolean;
  borderBeam?: boolean;
}

export const SpotlightCard: React.FC<SpotlightCardProps> = ({
  children,
  className = '',
  spotlightColor = 'rgba(56, 189, 248, 0.17)',
  enableTilt = true,
  borderBeam = false,
}) => {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const spotlightRef = useRef<HTMLDivElement | null>(null);
  const [hovered, setHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    if (spotlightRef.current) {
      spotlightRef.current.style.background = `radial-gradient(360px circle at ${x}px ${y}px, ${spotlightColor}, transparent 75%)`;
    }

    if (enableTilt) {
      const percentX = x / rect.width - 0.5;
      const percentY = y / rect.height - 0.5;
      const rotateY = (percentX * 7).toFixed(2);
      const rotateX = (-percentY * 7).toFixed(2);
      el.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    }
  };

  const handleMouseLeave = () => {
    setHovered(false);
    if (cardRef.current && enableTilt) {
      cardRef.current.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg)';
    }
  };

  return (
    <div className="h-full">
      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={handleMouseLeave}
        className={`relative h-full overflow-hidden rounded-2xl transition-transform duration-200 ease-out will-change-transform ${
          borderBeam ? 'p-[1.5px]' : 'border border-sky-400/15'
        } ${className}`}
      >
        {/* Continuous Rotating Border Beam for AZ-104 & LogSentinel */}
        {borderBeam && <div className="beam-spinner" aria-hidden="true" />}

        <div
          style={{ backgroundColor: 'var(--panel-bg)' }}
          className={`relative h-full w-full overflow-hidden rounded-[15px] backdrop-blur-xl transition-colors duration-300 ${
            borderBeam ? 'border border-sky-400/20' : ''
          }`}
        >
          {/* Mouse-Tracking Radial Spotlight */}
          <div
            ref={spotlightRef}
            aria-hidden="true"
            className={`pointer-events-none absolute inset-0 z-0 transition-opacity duration-300 ${
              hovered ? 'opacity-100' : 'opacity-0'
            }`}
          />

          <div className="relative z-10 h-full">{children}</div>
        </div>
      </div>
    </div>
  );
};
