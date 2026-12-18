import React, { useEffect, useState } from 'react';

export default function CustomCursor() {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [label, setLabel] = useState('');
  const [isHovering, setIsHovering] = useState(false);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const isTouch = window.matchMedia('(pointer: coarse)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (isTouch || reduced) return;

    setEnabled(true);

    const onMouseMove = (e) => {
      setPos({ x: e.clientX, y: e.clientY });
      const target = e.target.closest('[data-cursor]');
      if (target) {
        setLabel(target.getAttribute('data-cursor') || '');
        setIsHovering(true);
      } else if (e.target.closest('a, button')) {
        setLabel('');
        setIsHovering(true);
      } else {
        setLabel('');
        setIsHovering(false);
      }
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMouseMove);
  }, []);

  if (!enabled) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[90] hidden lg:block">
      {/* Outer ring */}
      <div
        style={{
          transform: `translate3d(${pos.x}px, ${pos.y}px, 0) translate(-50%, -50%)`,
        }}
        className={`fixed top-0 left-0 rounded-full border border-[#C9A66B] transition-all duration-150 ease-out flex items-center justify-center ${
          label
            ? 'w-20 h-20 bg-[#081C35]/90 text-[#C9A66B] border-[#C9A66B]'
            : isHovering
              ? 'w-11 h-11 bg-[#C9A66B]/10'
              : 'w-8 h-8'
        }`}
      >
        {label && (
          <span className="font-display text-[10px] uppercase tracking-widest font-semibold">
            {label}
          </span>
        )}
      </div>
      {/* Inner dot */}
      {!label && (
        <div
          style={{
            transform: `translate3d(${pos.x}px, ${pos.y}px, 0) translate(-50%, -50%)`,
          }}
          className="fixed top-0 left-0 w-1.5 h-1.5 rounded-full bg-[#C9A66B]"
        />
      )}
    </div>
  );
}
